(function () {
  const clientIdKey = "saybit-client-id";
  const productionApiOrigin = "https://one-sentence-english.pages.dev";
  const minimumSeconds = 8;
  const maximumSeconds = 15;
  const cache = new Map();

  let capture = null;
  let referenceBlob = null;
  let referenceUrl = null;
  let voiceToken = null;
  let enrollmentPromise = null;
  let status = "先录一段参考声音，再试听三档回答。";
  let generatedAudio = null;
  let generating = false;

  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
  }

  function personalVoiceIcon() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M6 10v4M9 7v10M12 4v16M15 7v10M18 10v4" />
    </svg>`;
  }

  function renderSetup() {
    return `<section class="personal-voice-lab">
      <div class="personal-voice-heading"><div><span>实验</span><h3>用我的声音听</h3></div><i>CosyVoice 3.5</i></div>
      <p class="personal-voice-intro">自然朗读 8～15 秒，生成本页临时音色。</p>
      <details class="personal-voice-details" ${referenceBlob ? "" : "open"}>
        <summary>录音稿与隐私说明</summary>
        <blockquote>今天状态不错！你准备好了吗？别紧张，我们先打一局试试。要是我赢了，你可别找借口啊！</blockquote>
        <p>像和朋友聊天一样朗读。录音会发送至阿里云临时存储，最长保留 48 小时。</p>
        <label class="personal-voice-consent"><input type="checkbox" data-personal-voice-consent> 这是我的声音，我同意用于本次音色试听。</label>
      </details>
      <div class="personal-voice-controls">
        <button data-personal-voice-action="record">${capture ? "■ 停止" : referenceBlob ? "● 重录" : "● 开始录音"}</button>
        <button data-personal-voice-action="replay" ${referenceBlob ? "" : "disabled"}>▶ 回放</button>
        <button data-personal-voice-action="delete" aria-label="删除云端音色" ${voiceToken ? "" : "disabled"}>删除</button>
      </div>
      <p class="personal-voice-status" role="status">${escapeHtml(status)}</p>
    </section>`;
  }

  function renderButton(text, style = "natural") {
    return `<button class="personal-voice-play" data-personal-voice-action="generate" data-text="${escapeHtml(text)}" data-style="${escapeHtml(style)}" aria-label="用我的声音朗读" title="用我的声音朗读">${personalVoiceIcon()}</button>`;
  }

  function updateUi() {
    document.querySelectorAll(".personal-voice-status").forEach((item) => { item.textContent = status; });
    document.querySelectorAll('[data-personal-voice-action="record"]').forEach((button) => {
      button.textContent = capture ? "■ 停止" : referenceBlob ? "● 重录" : "● 开始录音";
    });
    document.querySelectorAll('[data-personal-voice-action="replay"]').forEach((button) => { button.disabled = !referenceBlob; });
    document.querySelectorAll('[data-personal-voice-action="delete"]').forEach((button) => { button.disabled = !voiceToken; });
  }

  function setStatus(message) {
    status = message;
    updateUi();
  }

  async function startCapture() {
    const consent = document.querySelector("[data-personal-voice-consent]");
    if (!consent?.checked) {
      setStatus("请先确认这是你本人的声音，并同意本次生成。");
      consent?.focus();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !(window.AudioContext || window.webkitAudioContext)) {
      setStatus("当前浏览器不支持参考声音录制。");
      return;
    }

    if (voiceToken) await removeRemoteVoice({ silent: true, forceForget: true });
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const context = new AudioContextClass();
      await context.resume();
      const source = context.createMediaStreamSource(stream);
      const processor = context.createScriptProcessor(4096, 1, 1);
      const chunks = [];
      source.connect(processor);
      processor.connect(context.destination);
      processor.onaudioprocess = (event) => chunks.push(new Float32Array(event.inputBuffer.getChannelData(0)));
      const startedAt = performance.now();
      const timer = setTimeout(() => stopCapture(true), maximumSeconds * 1000);
      capture = { stream, context, source, processor, chunks, startedAt, timer };
      setStatus(`正在录制，读满 ${minimumSeconds} 秒即可；${maximumSeconds} 秒会自动停止。`);
    } catch (error) {
      stream?.getTracks().forEach((track) => track.stop());
      setStatus(error?.name === "NotAllowedError" ? "麦克风权限被拒绝，请允许后重试。" : "无法开始录音，请检查麦克风。");
    }
  }

  async function stopCapture(save) {
    const current = capture;
    if (!current) return;
    capture = null;
    clearTimeout(current.timer);
    current.processor.disconnect();
    current.source.disconnect();
    current.stream.getTracks().forEach((track) => track.stop());
    await current.context.close().catch(() => {});
    const seconds = (performance.now() - current.startedAt) / 1000;
    if (!save || seconds < minimumSeconds) {
      setStatus(save ? `只录了 ${seconds.toFixed(1)} 秒，请至少读满 ${minimumSeconds} 秒。` : "参考声音录制已取消。");
      return;
    }
    const samples = mergeChunks(current.chunks);
    referenceBlob = wavBlob(samples, current.context.sampleRate);
    if (referenceUrl) URL.revokeObjectURL(referenceUrl);
    referenceUrl = URL.createObjectURL(referenceBlob);
    cache.clear();
    document.querySelectorAll(".personal-voice-details").forEach((details) => { details.open = false; });
    setStatus(`参考声音已就绪（${Math.min(seconds, maximumSeconds).toFixed(1)} 秒）。点击回答旁的“我”试听。`);
  }

  function mergeChunks(chunks) {
    const length = chunks.reduce((total, chunk) => total + chunk.length, 0);
    const samples = new Float32Array(length);
    let offset = 0;
    chunks.forEach((chunk) => { samples.set(chunk, offset); offset += chunk.length; });
    return samples;
  }

  function wavBlob(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    writeAscii(view, 0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeAscii(view, 8, "WAVE");
    writeAscii(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeAscii(view, 36, "data");
    view.setUint32(40, samples.length * 2, true);
    samples.forEach((sample, index) => {
      const clipped = Math.max(-1, Math.min(1, sample));
      view.setInt16(44 + index * 2, clipped < 0 ? clipped * 0x8000 : clipped * 0x7fff, true);
    });
    return new Blob([buffer], { type: "audio/wav" });
  }

  function writeAscii(view, offset, value) {
    for (let index = 0; index < value.length; index += 1) view.setUint8(offset + index, value.charCodeAt(index));
  }

  function clientId() {
    let value = localStorage.getItem(clientIdKey);
    if (!value) {
      value = typeof window.crypto?.randomUUID === "function" ? window.crypto.randomUUID() : `client-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(clientIdKey, value);
    }
    return value;
  }

  function apiUrl() {
    try {
      if (window.Capacitor?.isNativePlatform?.()) return `${productionApiOrigin}/api/personal-voice`;
    } catch {
      // Use the same-origin endpoint in browsers.
    }
    return "/api/personal-voice";
  }

  async function enroll() {
    if (voiceToken) return voiceToken;
    if (enrollmentPromise) return enrollmentPromise;
    setStatus("正在上传参考录音并创建临时音色，首次需要稍等…");
    enrollmentPromise = (async () => {
      const form = new FormData();
      form.append("action", "enroll");
      form.append("reference", referenceBlob, "saybit-reference.wav");
      const data = await request(form, 90000);
      if (!data.voiceToken) throw new Error("阿里云没有返回个人音色会话。");
      voiceToken = data.voiceToken;
      updateUi();
      return voiceToken;
    })();
    try {
      return await enrollmentPromise;
    } finally {
      enrollmentPromise = null;
    }
  }

  async function generate(text, style, button) {
    if (!referenceBlob) {
      setStatus("请先在上方录制 8～15 秒参考声音。");
      document.querySelector(".personal-voice-lab")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (generating) return;
    const cacheKey = `${style}:${text}`;
    if (cache.has(cacheKey)) {
      playGenerated(cache.get(cacheKey));
      setStatus("正在播放本页已生成的个人音色。");
      return;
    }

    generating = true;
    button.disabled = true;
    button.innerHTML = '<span class="personal-voice-loading" aria-hidden="true"></span>';
    try {
      const token = await enroll();
      setStatus("临时音色已创建，正在生成英文语音…");
      const data = await request({ action: "synthesize", voiceToken: token, text, style }, 90000);
      if (!data.audioUrl) throw new Error("个人音色生成失败。");
      cache.set(cacheKey, data.audioUrl);
      playGenerated(data.audioUrl);
      setStatus("已生成并播放；本页再次点击不会重复生成计费。可随时删除云端音色。");
    } catch (error) {
      if (error.code === "VOICE_SESSION_INVALID") voiceToken = null;
      if (error.code === "VOICE_PREPARING") {
        setStatus("个人音色准备时间较长，请再等几秒后点击同一个“我”；不会重复创建或收费。");
        return;
      }
      const message = (error?.name === "AbortError" ? "个人音色生成超时" : error.message).replace(/[。！？，,\s]+$/u, "");
      setStatus(`${message}，已改用系统音色播放。`);
      playSystemVoice(text);
    } finally {
      generating = false;
      button.disabled = false;
      button.innerHTML = personalVoiceIcon();
      updateUi();
    }
  }

  async function request(body, timeoutMs, keepalive = false) {
    const controller = keepalive ? null : new AbortController();
    const timeout = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const jsonBody = !(body instanceof FormData);
      const response = await fetch(apiUrl(), {
        method: "POST",
        headers: { "X-Saybit-Client": clientId(), ...(jsonBody ? { "Content-Type": "application/json" } : {}) },
        body: jsonBody ? JSON.stringify(body) : body,
        signal: controller?.signal,
        keepalive,
      });
      const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(data.error?.message || "个人音色服务请求失败。");
        error.code = data.error?.code || "VOICE_REQUEST_FAILED";
        throw error;
      }
      return data;
    } finally {
      if (timeout) clearTimeout(timeout);
    }
  }

  async function removeRemoteVoice({ silent = false, keepalive = false, forceForget = false } = {}) {
    const token = voiceToken;
    if (!token) return true;
    try {
      await request({ action: "delete", voiceToken: token }, 20000, keepalive);
      if (voiceToken === token) voiceToken = null;
      cache.clear();
      if (!silent) setStatus("云端音色已删除；参考录音仍在本页，可再次生成。");
      updateUi();
      return true;
    } catch (error) {
      if (forceForget && voiceToken === token) voiceToken = null;
      if (!silent) setStatus(`${error.message} 请稍后再次点击删除。`);
      updateUi();
      return false;
    }
  }

  function clearReference() {
    referenceBlob = null;
    if (referenceUrl) URL.revokeObjectURL(referenceUrl);
    referenceUrl = null;
    cache.clear();
    generatedAudio?.pause();
    generatedAudio = null;
    updateUi();
  }

  function playGenerated(url) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    generatedAudio?.pause();
    generatedAudio = new Audio(url);
    generatedAudio.play().catch(() => setStatus("音频已生成，但浏览器阻止了自动播放，请再点击一次。"));
  }

  function playSystemVoice(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  }

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-personal-voice-action]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    const action = button.dataset.personalVoiceAction;
    if (action === "record") {
      if (capture) await stopCapture(true); else await startCapture();
    }
    if (action === "replay" && referenceUrl) new Audio(referenceUrl).play();
    if (action === "generate") await generate(button.dataset.text || "", button.dataset.style || "natural", button);
    if (action === "delete") await removeRemoteVoice();
  }, true);

  document.addEventListener("change", async (event) => {
    if (!event.target.matches("[data-personal-voice-consent]") || event.target.checked) return;
    if (capture) await stopCapture(false);
    await removeRemoteVoice({ silent: true, forceForget: true });
    clearReference();
    setStatus("授权已撤回，本页参考录音已清除，并已请求删除云端音色。");
  });

  window.addEventListener("pagehide", () => {
    void removeRemoteVoice({ silent: true, keepalive: true, forceForget: true });
    clearReference();
  });

  window.SaybitPersonalVoice = {
    renderSetup,
    renderButton,
    stop() { if (capture) stopCapture(false); generatedAudio?.pause(); },
  };
})();

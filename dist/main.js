const app = document.querySelector("#app");

const keys = {
  dailyComplete: "dailyComplete",
  history: "historyRecords",
  favorites: "favoriteIds",
  slow: "saybit-slow",
};

let sentences = [];
let recorder = null;
let recordingChunks = [];
let recordingUrl = null;

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`[Saybit] 无法读取 ${key}`, error);
    return fallback;
  }
}

function dateKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
  }).format(new Date());
}

function todaySentence() {
  const timestamp = new Date(`${dateKey()}T00:00:00+08:00`).getTime();
  const day = Math.floor(timestamp / 86400000);
  const index = ((day % sentences.length) + sentences.length) % sentences.length;
  return sentences[index];
}

function track(eventName) {
  console.log(`[Saybit] ${eventName}`, new Date().toISOString());
}

function setNotice(message) {
  const notice = document.querySelector("[data-notice]");
  if (notice) notice.textContent = message;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderHistory() {
  const records = readJson(keys.history, []);
  const now = Date.now();
  const recent = records.filter((record) => {
    const recordTime = new Date(`${record.date}T00:00:00+08:00`).getTime();
    return (now - recordTime) / 86400000 < 7;
  });
  const olderCount = Math.max(0, records.length - recent.length);
  const rows = recent
    .map((record) => {
      const sentence = sentences.find((item) => item.id === record.sentenceId);
      if (!sentence) return "";
      return `<li><span>${escapeHtml(record.date)}</span><strong>${escapeHtml(sentence.en)}</strong></li>`;
    })
    .join("");

  app.innerHTML = `
    <section class="page history-page">
      <p class="eyebrow">SAYBIT</p>
      <h1>历史</h1>
      <p class="muted">最近 7 天</p>
      <ul class="history-list">
        ${rows || '<li class="empty">还没有最近练习。</li>'}
      </ul>
      ${olderCount ? `
        <section class="pro-hint">
          <p>更早的 ${olderCount} 条记录已为你保留</p>
          <p class="muted">升级 Pro，可完整查看和管理 7 天以上的历史记录。</p>
          <button data-action="pro">了解 Pro（即将开放）</button>
        </section>
      ` : ""}
      <p class="widget-guide">想每天看见一句英语？可将 Saybit 添加到主屏幕。每日句子小组件将在后续版本提供，本阶段仅作说明。</p>
    </section>
    <nav class="nav">
      <a href="#today">今天</a>
      <a class="active" href="#history">历史</a>
    </nav>
  `;
}

function renderToday() {
  const sentence = todaySentence();
  const favoriteIds = readJson(keys.favorites, []);
  const isFavorite = favoriteIds.includes(sentence.id);
  const isComplete = localStorage.getItem(keys.dailyComplete) === dateKey();
  const related = sentence.relatedSentenceId
    ? sentences.find((item) => item.id === sentence.relatedSentenceId)
    : null;

  app.innerHTML = `
    <section class="page">
      <header>
        <div>
          <p class="eyebrow">SAYBIT</p>
          <p class="muted">${dateKey()}</p>
        </div>
        <button class="favorite ${isFavorite ? "selected" : ""}" data-action="favorite" aria-label="收藏今日句子">
          ${isFavorite ? "★" : "☆"}
        </button>
      </header>
      <article class="card">
        <p class="scene">${escapeHtml(sentence.scene)}</p>
        <h1>${escapeHtml(sentence.en)}</h1>
        <p class="meaning">${escapeHtml(sentence.cn)}</p>
        <div class="controls">
          <button data-action="tts">▶ 播放</button>
          <label>慢速 <input type="checkbox" data-action="slow" ${localStorage.getItem(keys.slow) === "true" ? "checked" : ""}></label>
          <button data-action="record">● 录音</button>
        </div>
        <p class="note">录音仅供自我回放对比。本产品不做AI发音纠错，读得不熟练，多听几遍原声即可。</p>
        <button class="complete ${isComplete ? "done" : ""}" data-action="complete">
          ${isComplete ? "今日已完成 ✓" : "今日完成"}
        </button>
        <button class="export" data-action="export">导出壁纸</button>
        <p class="notice" data-notice></p>
        <button class="more" data-action="more">展开更多用法 ▾</button>
        <div class="details" data-details hidden>
          <p><b>场景提示</b>${escapeHtml(sentence.scene)}</p>
          <p><b>重点短语</b>${sentence.phrase.map(escapeHtml).join(" · ")}</p>
          <p><b>正式变体</b>${escapeHtml(sentence.formalVariant)}</p>
          <p><b>口语变体</b>${escapeHtml(sentence.casualVariant)}</p>
          <p><b>改造提示</b>${escapeHtml(sentence.transformHint)}</p>
          ${related ? `<p><b>关联句子</b>${escapeHtml(related.en)}<br><span class="muted">${escapeHtml(related.cn)}</span></p>` : ""}
        </div>
      </article>
    </section>
    <nav class="nav">
      <a class="active" href="#today">今天</a>
      <a href="#history">历史</a>
    </nav>
  `;
}

function render() {
  if (!sentences.length) return;
  if (location.hash === "#history") {
    renderHistory();
  } else {
    renderToday();
  }
}

async function toggleRecording(button) {
  if (recorder && recorder.state === "recording") {
    recorder.stop();
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordingChunks = [];
    recorder = new MediaRecorder(stream);
    recorder.addEventListener("dataavailable", (event) => {
      if (event.data.size) recordingChunks.push(event.data);
    });
    recorder.addEventListener("stop", () => {
      stream.getTracks().forEach((trackItem) => trackItem.stop());
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      recordingUrl = URL.createObjectURL(
        new Blob(recordingChunks, { type: recorder.mimeType || "audio/webm" }),
      );
      button.textContent = "● 录音";
      const oldReplay = document.querySelector('[data-action="replay"]');
      if (oldReplay) oldReplay.remove();
      const replay = document.createElement("button");
      replay.dataset.action = "replay";
      replay.className = "control-button";
      replay.textContent = "↻ 回放";
      button.after(replay);
      setNotice("录音已保存在本次会话内存中。");
    });
    recorder.start();
    button.textContent = "■ 停止录音";
    setNotice("正在录音，再次点击停止。");
  } catch (error) {
    setNotice(
      error && error.name === "NotAllowedError"
        ? "麦克风权限被拒绝，请在浏览器设置中允许后重试。"
        : "无法访问麦克风，请检查设备权限。",
    );
  }
}

function speakToday() {
  if (!("speechSynthesis" in window)) {
    setNotice("当前浏览器不支持语音朗读。");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(todaySentence().en);
  utterance.lang = "en-US";
  utterance.rate = localStorage.getItem(keys.slow) === "true" ? 0.6 : 1;
  window.speechSynthesis.speak(utterance);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "tts") {
    track("tts_play");
    speakToday();
  }

  if (action === "record") {
    track("record_start");
    toggleRecording(button);
  }

  if (action === "replay" && recordingUrl) {
    track("record_play");
    new Audio(recordingUrl).play();
  }

  if (action === "more") {
    track("expand_more");
    const details = document.querySelector("[data-details]");
    details.hidden = !details.hidden;
    button.textContent = details.hidden ? "展开更多用法 ▾" : "收起更多用法 ▴";
  }

  if (action === "complete") {
    track("mark_complete");
    const day = dateKey();
    const history = readJson(keys.history, []);
    localStorage.setItem(keys.dailyComplete, day);
    if (!history.some((record) => record.date === day && record.sentenceId === todaySentence().id)) {
      history.push({ sentenceId: todaySentence().id, date: day });
      localStorage.setItem(keys.history, JSON.stringify(history));
    }
    render();
  }

  if (action === "favorite") {
    track("favorite_click");
    const favoriteIds = readJson(keys.favorites, []);
    const sentenceId = todaySentence().id;
    const nextIds = favoriteIds.includes(sentenceId)
      ? favoriteIds.filter((id) => id !== sentenceId)
      : [...favoriteIds, sentenceId];
    localStorage.setItem(keys.favorites, JSON.stringify(nextIds));
    render();
  }

  if (action === "export") {
    track("wallpaper_export");
    setNotice("建议先完成今日跟读练习，保存壁纸仅作为记忆快照。⚠️导出为当日静态图片，不会自动更新，每日打开App获取新句子。");
  }

  if (action === "pro") {
    track("pro_entry_click");
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches('[data-action="slow"]')) {
    localStorage.setItem(keys.slow, String(event.target.checked));
    track("tts_slow");
  }
});

window.addEventListener("hashchange", render);

async function start() {
  try {
    const response = await fetch("./sentences.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`sentences.json HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("sentences.json 没有可用句子");
    }
    sentences = data;
    render();
  } catch (error) {
    console.error("[Saybit] startup failed", error);
    app.innerHTML = `
      <section class="page">
        <p class="eyebrow">SAYBIT</p>
        <h1>句子加载失败</h1>
        <p class="muted">${escapeHtml(error instanceof Error ? error.message : "未知错误")}</p>
      </section>
    `;
  }
}

track("page_open");
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.warn("[Saybit] service worker registration failed", error);
  });
}
start();

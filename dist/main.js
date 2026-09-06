const app = document.querySelector("#app");

const keys = {
  dailyComplete: "dailyComplete",
  history: "historyRecords",
  favorites: "favoriteIds",
  slow: "saybit-slow",
  programStart: "saybit-program-start",
};

let sentences = [];
let reviewSentenceId = null;
let recorder = null;
let recordingChunks = [];
let recordingUrl = null;
const isProPreview = new URLSearchParams(location.search).get("pro") === "preview";
const revealedSentenceIds = new Set();
const visibleRecallIds = new Set();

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

function programStartDate() {
  let startDate = localStorage.getItem(keys.programStart);
  if (!startDate) {
    startDate = dateKey();
    localStorage.setItem(keys.programStart, startDate);
  }
  return startDate;
}

function dayNumber() {
  const todayTime = new Date(`${dateKey()}T00:00:00+08:00`).getTime();
  const startTime = new Date(`${programStartDate()}T00:00:00+08:00`).getTime();
  return Math.max(0, Math.floor((todayTime - startTime) / 86400000));
}

function todaySentence() {
  return sentences[dayNumber() % sentences.length];
}

function isSentenceUnlocked(sentence) {
  const index = sentences.findIndex((item) => item.id === sentence.id);
  return index >= 0 && index <= Math.min(dayNumber(), sentences.length - 1);
}

function canReviewSentence(sentence) {
  return isSentenceUnlocked(sentence)
    || (isProPreview && sentence.sceneId === todaySentence().sceneId);
}

function activeSentence() {
  const reviewSentence = reviewSentenceId
    ? sentences.find((item) => item.id === reviewSentenceId)
    : null;
  return reviewSentence && canReviewSentence(reviewSentence)
    ? reviewSentence
    : todaySentence();
}

function sceneSentences(sceneId) {
  return sentences
    .filter((item) => item.sceneId === sceneId)
    .sort((a, b) => a.sceneDay - b.sceneDay);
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

function renderExpressionList(sentence) {
  return sentence.dailyExpressions
    .map(
      (expression) => `
        <li>
          <strong>${escapeHtml(expression.en)}</strong>
          <span>${escapeHtml(expression.cn)}</span>
        </li>
      `,
    )
    .join("");
}

function renderVocabulary(sentence) {
  return sentence.vocabulary
    .map(
      (item) => `
        <li>
          <strong>${escapeHtml(item.word)}</strong>
          <span>${escapeHtml(item.meaning)}</span>
        </li>
      `,
    )
    .join("");
}

function renderDialogue(sentence) {
  return sentence.dialogue
    .map(
      (line) => `
        <li class="dialogue-line ${line.role === "user" ? "user-line" : "partner-line"}">
          <div class="dialogue-speaker">
            <span>${escapeHtml(line.speaker)}</span>
            ${line.role === "user" ? "<em>轮到你说</em>" : ""}
          </div>
          <div class="dialogue-copy">
            <strong>${escapeHtml(line.en)}</strong>
            <span>${escapeHtml(line.cn)}</span>
          </div>
          ${line.role === "user"
            ? '<button data-action="record" class="line-action">● 跟读录音</button>'
            : `<button data-action="dialogue-tts" data-text="${escapeHtml(line.en)}" class="line-action">▶ 听这一句</button>`}
        </li>
      `,
    )
    .join("");
}

function renderSceneTimeline(sentence) {
  return sceneSentences(sentence.sceneId)
    .map((item) => {
      const unlocked = canReviewSentence(item);
      const current = item.id === sentence.id;
      if (unlocked) {
        return `
          <button class="timeline-day ${current ? "current" : ""}" data-action="review" data-id="${escapeHtml(item.id)}">
            <span>第 ${item.sceneDay} 天${!isSentenceUnlocked(item) ? " · Pro" : ""}</span>
            <strong>${escapeHtml(item.en)}</strong>
          </button>
        `;
      }
      return `
        <button class="timeline-day locked" data-action="pro">
          <span>第 ${item.sceneDay} 天 · Pro 提前学</span>
          <strong>尚未解锁</strong>
        </button>
      `;
    })
    .join("");
}

function renderUnlockedScenes() {
  const sceneIds = [...new Set(sentences.map((item) => item.sceneId))];
  return sceneIds
    .map((sceneId) => {
      const items = sceneSentences(sceneId).filter(isSentenceUnlocked);
      if (!items.length) return "";
      return `
        <section class="unlocked-scene">
          <div class="scene-list-heading">
            <strong>${escapeHtml(items[0].sceneTitle)}</strong>
            <span>已解锁 ${items.length}/${items[0].sceneDuration}</span>
          </div>
          <div class="review-list">
            ${items
              .map(
                (item) => `
                  <button data-action="review" data-id="${escapeHtml(item.id)}">
                    <span>第 ${item.sceneDay} 天</span>
                    <strong>${escapeHtml(item.en)}</strong>
                  </button>
                `,
              )
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");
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
      return `
        <li>
          <span>${escapeHtml(record.date)}</span>
          <strong>${escapeHtml(sentence.en)}</strong>
        </li>
      `;
    })
    .join("");

  app.innerHTML = `
    <section class="page history-page">
      <p class="eyebrow">SAYBIT</p>
      <h1>历史</h1>
      <p class="muted">最近 7 天完成记录</p>
      <ul class="history-list">
        ${rows || '<li class="empty">还没有最近练习。</li>'}
      </ul>
      ${olderCount ? `
        <section class="pro-hint">
          <p>更早的 ${olderCount} 条完成记录已为你保留</p>
          <p class="muted">升级 Pro，可完整查看和管理 7 天以上的完成记录。</p>
          <button data-action="pro">了解 Pro（即将开放）</button>
        </section>
      ` : ""}

      <section class="scene-library">
        <div class="section-heading">
          <div>
            <p class="eyebrow">SCENE REVIEW</p>
            <h2>已解锁场景</h2>
          </div>
          <span>永久可复习</span>
        </div>
        ${renderUnlockedScenes()}
      </section>

      <p class="widget-guide">想每天看见一句英语？可将 Saybit 添加到主屏幕。每日句子小组件将在后续版本提供，本阶段仅作说明。</p>
      <p class="notice" data-notice></p>
    </section>
    <nav class="nav">
      <a href="#today">今天</a>
      <a class="active" href="#history">历史</a>
    </nav>
  `;
}

function renderToday() {
  const sentence = activeSentence();
  const actualToday = todaySentence();
  const isReview = sentence.id !== actualToday.id;
  const favoriteIds = readJson(keys.favorites, []);
  const isFavorite = favoriteIds.includes(sentence.id);
  const isComplete = localStorage.getItem(keys.dailyComplete) === dateKey();
  const related = sentence.relatedSentenceId
    ? sentences.find((item) => item.id === sentence.relatedSentenceId)
    : null;
  const unlockedRelated = related && isSentenceUnlocked(related) ? related : null;
  const hasDialogue = Array.isArray(sentence.dialogue) && sentence.dialogue.length > 0;
  const isRevealed = !hasDialogue || revealedSentenceIds.has(sentence.id);
  const isRecallVisible = visibleRecallIds.has(sentence.id);

  app.innerHTML = `
    <section class="page">
      <header>
        <div>
          <p class="eyebrow">SAYBIT${isProPreview ? " · PRO PREVIEW" : ""}</p>
          <p class="muted">${isReview ? "已解锁内容复习" : dateKey()}</p>
        </div>
        <button class="favorite ${isFavorite ? "selected" : ""}" data-action="favorite" aria-label="收藏当前句子">
          ${isFavorite ? "★" : "☆"}
        </button>
      </header>

      <article class="card">
        <div class="scene-progress">
          <div>
            <p class="scene">${escapeHtml(sentence.scene)}</p>
            <p class="scene-title">${escapeHtml(sentence.sceneTitle)}</p>
          </div>
          <span>第 ${sentence.sceneDay}/${sentence.sceneDuration} 天</span>
        </div>

        ${isReview ? '<button class="back-today" data-action="today-return">返回今日学习</button>' : ""}

        ${!isRevealed ? `
          <section class="scene-challenge">
            <p class="section-label">先别看英文，想一想</p>
            <h1>你会怎么说？</h1>
            <p class="challenge-prompt">${escapeHtml(sentence.promptCn)}</p>
            <div class="challenge-actions">
              <button data-action="record">● 先试着说</button>
              <button data-action="reveal">查看地道表达</button>
            </div>
            ${recordingUrl ? '<button class="attempt-replay" data-action="replay">↻ 回放刚才的尝试</button>' : ""}
            <p class="note">想不到也没关系，可以直接查看表达。录音仅供本地回放，不识别、不评分、不上传。</p>
          </section>
        ` : `
          <section class="core-reveal">
            <p class="section-label">今日核心句</p>
            <h1>${escapeHtml(sentence.en)}</h1>
            <p class="meaning">${escapeHtml(sentence.cn)}</p>
          </section>

          <div class="controls">
            <button data-action="tts">▶ 播放</button>
            <label>慢速 <input type="checkbox" data-action="slow" ${localStorage.getItem(keys.slow) === "true" ? "checked" : ""}></label>
            <button data-action="record">● 跟读录音</button>
          </div>
          ${recordingUrl ? '<button class="attempt-replay" data-action="replay">↻ 回放我的录音</button>' : ""}
          <p class="note">录音仅供自我回放对比。本产品不做AI发音纠错，读得不熟练，多听几遍原声即可。</p>

          <section class="daily-expressions" aria-label="今日常用表达">
            <p class="section-label">今天再带走两句</p>
            <ul>${renderExpressionList(sentence)}</ul>
          </section>

          ${hasDialogue ? `
            <section class="context-dialogue">
              <div class="context-heading">
                <div>
                  <p class="section-label">放进真实上下文</p>
                  <h2>跟读这段对话</h2>
                </div>
                <button data-action="dialogue-all">▶ 播放整段</button>
              </div>
              <ul>${renderDialogue(sentence)}</ul>
              <p class="context-tip">先听对方说，再读出标有“轮到你说”的台词。</p>
            </section>

            <section class="recall-card">
              <p class="section-label">最后再主动说一次</p>
              <p class="recall-prompt">${escapeHtml(sentence.promptCn)}</p>
              <div class="recall-answer ${isRecallVisible ? "" : "masked"}">
                ${isRecallVisible ? escapeHtml(sentence.en) : "英文暂时隐藏"}
              </div>
              <div class="recall-actions">
                <button data-action="record">● 轮到你说</button>
                <button data-action="recall-toggle">${isRecallVisible ? "隐藏参考表达" : "查看参考表达"}</button>
              </div>
            </section>
          ` : ""}

          ${isReview
            ? '<button class="complete review-return" data-action="today-return">复习完成，返回今天</button>'
            : `<button class="complete ${isComplete ? "done" : ""}" data-action="complete">${isComplete ? "今日已完成 ✓" : "今日完成"}</button>`}

          <button class="export" data-action="export">导出壁纸</button>

          <button class="more" data-action="more">展开更多用法 ▾</button>
          <div class="details" data-details hidden>
          <section class="detail-block">
            <h3>重点短语</h3>
            <div class="phrase-tags">
              ${sentence.phrase.map((phrase) => `<span>${escapeHtml(phrase)}</span>`).join("")}
            </div>
          </section>
          <section class="detail-block">
            <h3>需要记住的单词</h3>
            <ul class="vocabulary-list">${renderVocabulary(sentence)}</ul>
          </section>
          <p><b>正式变体</b>${escapeHtml(sentence.formalVariant)}</p>
          <p><b>口语变体</b>${escapeHtml(sentence.casualVariant)}</p>
          <p><b>改造提示</b>${escapeHtml(sentence.transformHint)}</p>
          ${unlockedRelated ? `
            <p>
              <b>关联句子</b>
              ${escapeHtml(unlockedRelated.en)}<br>
              <span class="muted">${escapeHtml(unlockedRelated.cn)}</span>
            </p>
          ` : ""}

          <section class="scene-timeline">
            <div class="timeline-heading">
              <h3>本场景时间线</h3>
              <span>已解锁内容永久可复习</span>
            </div>
            <div class="timeline-list">${renderSceneTimeline(sentence)}</div>
            <p class="pro-copy">Pro 可提前学习本场景尚未解锁的表达。本阶段仅作功能占位，不接支付。</p>
          </section>
          </div>
        `}
        <p class="notice" data-notice></p>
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

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    setNotice("当前浏览器不支持语音朗读。");
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = localStorage.getItem(keys.slow) === "true" ? 0.6 : 1;
  window.speechSynthesis.speak(utterance);
}

function speakActiveSentence() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speakText(activeSentence().en);
}

function speakDialogue() {
  if (!("speechSynthesis" in window)) {
    setNotice("当前浏览器不支持语音朗读。");
    return;
  }
  const sentence = activeSentence();
  if (!Array.isArray(sentence.dialogue)) return;
  window.speechSynthesis.cancel();
  sentence.dialogue.forEach((line) => speakText(line.en));
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "tts") {
    track("tts_play");
    speakActiveSentence();
  }

  if (action === "dialogue-tts") {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    speakText(button.dataset.text || "");
  }

  if (action === "dialogue-all") {
    speakDialogue();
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

  if (action === "reveal") {
    revealedSentenceIds.add(activeSentence().id);
    render();
  }

  if (action === "recall-toggle") {
    const sentenceId = activeSentence().id;
    if (visibleRecallIds.has(sentenceId)) {
      visibleRecallIds.delete(sentenceId);
    } else {
      visibleRecallIds.add(sentenceId);
    }
    render();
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
    const sentenceId = activeSentence().id;
    const nextIds = favoriteIds.includes(sentenceId)
      ? favoriteIds.filter((id) => id !== sentenceId)
      : [...favoriteIds, sentenceId];
    localStorage.setItem(keys.favorites, JSON.stringify(nextIds));
    render();
  }

  if (action === "review") {
    reviewSentenceId = button.dataset.id;
    if (location.hash === "#today") {
      render();
    } else {
      location.hash = "#today";
    }
  }

  if (action === "today-return") {
    reviewSentenceId = null;
    render();
  }

  if (action === "export") {
    track("wallpaper_export");
    setNotice("建议先完成今日跟读练习，保存壁纸仅作为记忆快照。⚠️导出为当日静态图片，不会自动更新，每日打开App获取新句子。");
  }

  if (action === "pro") {
    track("pro_entry_click");
    setNotice("Pro 可提前学习本场景全部表达，即将开放。本阶段不接真实支付。");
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
    programStartDate();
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

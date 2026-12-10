const SEEDS = [
  { theme: "咖啡店点单", emoji: "☕", partnerRole: "店员", subs: ["点咖啡", "找座位", "结账打包"] },
  { theme: "餐厅点餐", emoji: "🍜", partnerRole: "服务员", subs: ["看菜单点菜", "催菜换菜", "结账打包"] },
  { theme: "超市购物", emoji: "🛒", partnerRole: "店员", subs: ["问商品位置", "问价格优惠", "退换货"] },
  { theme: "机场值机", emoji: "✈️", partnerRole: "地勤人员", subs: ["办登机牌", "托运行李", "选座位"] },
  { theme: "酒店入住", emoji: "🏨", partnerRole: "前台", subs: ["办理入住", "提房间要求", "延后退房"] },
  { theme: "健身房", emoji: "💪", partnerRole: "教练", subs: ["问器械用法", "请教练指导", "办会员卡"] },
  { theme: "求职面试", emoji: "💼", partnerRole: "面试官", subs: ["自我介绍", "聊项目经历", "谈薪资福利"] },
  { theme: "看医生", emoji: "🩺", partnerRole: "医生", subs: ["描述症状", "问检查用药", "预约复诊"] },
  { theme: "租房看房", emoji: "🏠", partnerRole: "房东", subs: ["问房子情况", "谈租金条款", "约签约"] },
  { theme: "聚会认识新朋友", emoji: "🎈", partnerRole: "新朋友", subs: ["开场自我介绍", "聊兴趣爱好", "留联系方式"] },
];

const KEYS = {
  sceneCache: "saybit-conv-scene-cache",
  sessions: "saybit-conv-sessions",
  favorites: "saybit-conv-favorites",
  lastTheme: "saybit-conv-last-theme",
};

const $ = (selector) => document.querySelector(selector);
const state = {
  scene: null,
  history: [],
  goalIndex: 0,
  englishTurns: 0,
  hintsUsed: 0,
  bestExpression: null,
  startedAt: null,
  finished: false,
};

let mediaRecorder = null;
let audioChunks = [];
let recordTimer = null;
let recordSeconds = 0;
let recording = false;
let recordStarting = false;
let pressHeld = false;
let sessionGeneration = 0;
let currentSessionSaved = false;

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));
}

async function parseApiJson(response) {
  const contentType = response.headers.get("Content-Type") || "";
  if (!contentType.includes("application/json")) throw new Error("API_UNAVAILABLE");
  try {
    return await response.json();
  } catch {
    throw new Error("API_UNAVAILABLE");
  }
}

function friendlyApiError(error) {
  if (error.message === "API_UNAVAILABLE" || error.message === "Failed to fetch") {
    return "本地静态预览没有 AI 接口，真实对话请运行 npm run dev:ai";
  }
  return error.message;
}
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("本地存储已满，这次记录没能保存");
  }
}

function shanghaiDayKey() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Shanghai" });
}

function go(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(`#screen-${name}`).classList.add("active");
  closeFeedback();
  if (name !== "chat") {
    sessionGeneration += 1;
    pressHeld = false;
    discardRecording();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }
  if (name === "history") renderHistory();
  if (name === "favorites") renderFavorites();
}

let toastTimer;
function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  speechSynthesis.speak(utterance);
}

/* ── 首页 ─────────────────────────── */
function renderHome() {
  const lastTheme = localStorage.getItem(KEYS.lastTheme);
  const current = SEEDS.find((seed) => seed.theme === lastTheme) || SEEDS[0];
  $("#currentEmoji").textContent = current.emoji;
  $("#currentTitle").textContent = current.theme;
  $("#sceneGrid").innerHTML = SEEDS.map((seed) => `
    <button class="scene-tile${seed.theme === current.theme ? " active" : ""}" type="button" data-theme="${seed.theme}">
      <span class="tile-emoji">${seed.emoji}</span>
      <strong>${seed.theme}</strong>
      <span>和${seed.partnerRole}练口语</span>
    </button>`).join("");
  $("#sceneGrid").querySelectorAll(".scene-tile").forEach((tile) => {
    tile.addEventListener("click", () => startScene(tile.dataset.theme));
  });
  $("#startBtn").onclick = () => startScene(current.theme);
}

/* ── 场景生成 ─────────────────────── */
async function startScene(theme, subScene = "") {
  const generation = ++sessionGeneration;
  const seed = SEEDS.find((item) => item.theme === theme) || { theme, partnerRole: "场景搭档", emoji: "💬" };
  try {
    localStorage.setItem(KEYS.lastTheme, theme);
  } catch {
  }
  const cache = readJson(KEYS.sceneCache, {});
  const dayKey = shanghaiDayKey();
  const cacheKey = `${theme}:${subScene}:${dayKey}`;

  go("chat");
  state.scene = null;
  $("#chatStream").innerHTML = "";
  $("#chatSceneName").textContent = subScene ? `${theme} · ${subScene}` : theme;
  $("#recordHint").textContent = "正在准备场景…";
  $("#recordBtn").classList.remove("recording", "thinking");
  renderSubScenes(seed, subScene);
  resetSession();

  let scene = cache[cacheKey];
  if (!scene) {
    try {
      const response = await fetch("/api/conversation-start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, partnerRole: seed.partnerRole, subScene }),
      });
      const data = await parseApiJson(response);
      if (!response.ok) throw new Error(data?.error?.message || "场景生成失败");
      scene = data;
      if (!data.degraded) {
        Object.keys(cache).forEach((key) => { if (!key.endsWith(`:${dayKey}`)) delete cache[key]; });
        cache[cacheKey] = scene;
        writeJson(KEYS.sceneCache, cache);
      }
    } catch (error) {
      if (generation === sessionGeneration) showToast("场景生成失败，已用保底开场（本地预览无 AI 接口）");
      scene = {
        theme, partnerRole: seed.partnerRole,
        goals: subScene
          ? [`说明${subScene}的需求`, "回应追问并补充细节", "确认信息并道谢"]
          : ["打招呼并说明来意", "提出一个具体需求", "确认信息并道谢"],
        openerEn: "Hi! How can I help you today?",
        scaffold: "I'd like …（我想要……）",
      };
    }
  }

  if (generation !== sessionGeneration) return;
  state.scene = { ...scene, goalIndex: 0 };
  addBubble("partner", scene.openerEn, scene.partnerRole || seed.partnerRole, true);
  setScaffold(scene.scaffold);
  updateGoalDots();
  $("#recordHint").textContent = "按住说话，松开发送";
}

function renderSubScenes(seed, activeSub) {
  const row = $("#subSceneRow");
  row.innerHTML = "";
  ["自由聊", ...(seed.subs || [])].forEach((label) => {
    const value = label === "自由聊" ? "" : label;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `subscene-chip${value === activeSub ? " active" : ""}`;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      if (value !== activeSub) startScene(seed.theme, value);
    });
    row.append(chip);
  });
}

function resetSession() {
  state.history = [];
  state.goalIndex = 0;
  state.englishTurns = 0;
  state.hintsUsed = 0;
  state.bestExpression = null;
  state.startedAt = Date.now();
  state.finished = false;
  state.pendingTurn = null;
  currentSessionSaved = false;
}

/* ── 对话渲染 ─────────────────────── */
function addBubble(role, text, speakerName, autoplay = false) {
  state.history.push({ role, text });
  const bubble = document.createElement("div");
  bubble.className = `bubble ${role}`;
  const label = document.createElement("span");
  label.className = "bubble-role";
  label.textContent = speakerName || (role === "user" ? "你" : "搭档");
  const content = document.createElement("span");
  content.lang = "en";
  content.textContent = text;
  bubble.append(label, content);
  if (role === "partner") {
    const tools = document.createElement("div");
    tools.className = "bubble-tools";
    const play = document.createElement("button");
    play.type = "button";
    play.textContent = "🔊 播放";
    play.addEventListener("click", () => speak(text));
    tools.append(play);
    bubble.append(tools);
  }
  $("#chatStream").append(bubble);
  $("#chatStream").scrollTop = $("#chatStream").scrollHeight;
  if (autoplay) speak(text);
}

function setScaffold(text) {
  $("#scaffold").remove();
  if (!text) return;
  const scaffold = document.createElement("div");
  scaffold.className = "scaffold";
  scaffold.id = "scaffold";
  scaffold.textContent = `💡 试试这样说：${text}`;
  $("#chatStream").append(scaffold);
  $("#chatStream").scrollTop = $("#chatStream").scrollHeight;
}

function updateGoalDots() {
  const goals = state.scene?.goals || [];
  $("#goalDots").innerHTML = `目标 ${Math.min(state.goalIndex + 1, goals.length)}/${goals.length} `
    + goals.map((_, index) => `<i class="${index < state.goalIndex ? "done" : index === state.goalIndex ? "current" : ""}"></i>`).join("");
}

/* ── 录音 ─────────────────────────── */
async function beginRecording(event) {
  event.preventDefault();
  if (event.button !== 0) return;
  if (recording || recordStarting || $("#recordBtn").classList.contains("thinking") || !state.scene) return;
  recordStarting = true;
  pressHeld = true;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    recordStarting = false;
    showToast("需要麦克风权限才能开口练习，请在浏览器设置里允许");
    return;
  }
  if (!pressHeld || !state.scene) {
    stream.getTracks().forEach((track) => track.stop());
    recordStarting = false;
    return;
  }
  try {
    const mimeType = ["audio/mp4", "audio/webm"].find((type) => MediaRecorder.isTypeSupported(type));
    mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  } catch {
    stream.getTracks().forEach((track) => track.stop());
    recordStarting = false;
    showToast("当前浏览器不支持录音，请换用最新版浏览器");
    return;
  }
  audioChunks = [];
  mediaRecorder.ondataavailable = (e) => { if (e.data.size) audioChunks.push(e.data); };
  mediaRecorder.onstop = sendRecording;
  mediaRecorder.start();
  recording = true;
  recordStarting = false;
  recordSeconds = 0;
  $("#recordBtn").classList.add("recording");
  recordTimer = setInterval(() => {
    recordSeconds += 1;
    $("#recordHint").textContent = `录音中 0:${String(recordSeconds).padStart(2, "0")} / 0:30 · 松开发送`;
    if (recordSeconds >= 30) stopRecording();
  }, 1000);
  $("#recordHint").textContent = "录音中 0:00 / 0:30 · 松开发送";
}

function stopRecording() {
  pressHeld = false;
  if (!recording) return;
  recording = false;
  clearInterval(recordTimer);
  $("#recordBtn").classList.remove("recording");
  if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
  mediaRecorder?.stream.getTracks().forEach((track) => track.stop());
}

function discardRecording() {
  recording = false;
  clearInterval(recordTimer);
  $("#recordBtn").classList.remove("recording", "thinking");
  if (mediaRecorder) {
    mediaRecorder.onstop = null;
    if (mediaRecorder.state !== "inactive") mediaRecorder.stop();
    mediaRecorder.stream.getTracks().forEach((track) => track.stop());
    mediaRecorder = null;
  }
  audioChunks = [];
}

async function sendRecording() {
  const generation = sessionGeneration;
  const blob = new Blob(audioChunks, { type: mediaRecorder?.mimeType || "audio/webm" });
  if (blob.size < 500) {
    $("#recordHint").textContent = "时间太短啦，按住多说一点";
    return;
  }
  $("#recordBtn").classList.add("thinking");
  $("#recordHint").textContent = "正在听 → 正在想怎么夸你…";
  $("#scaffold")?.remove();

  const form = new FormData();
  form.append("audio", blob, `speech.${blob.type.includes("mp4") ? "m4a" : "webm"}`);
  form.append("scene", JSON.stringify({
    theme: state.scene.theme,
    partnerRole: state.scene.partnerRole,
    goals: state.scene.goals,
    goalIndex: state.goalIndex,
    scaffold: state.scene.scaffold,
  }));
  form.append("history", JSON.stringify(state.history.slice(-12)));

  let data;
  try {
    const response = await fetch("/api/conversation-turn", { method: "POST", body: form });
    data = await parseApiJson(response);
    if (!response.ok) throw new Error(data?.error?.message || "反馈失败");
  } catch (error) {
    if (generation !== sessionGeneration) return;
    $("#recordBtn").classList.remove("thinking");
    $("#recordHint").textContent = "按住说话，松开发送";
    showToast(friendlyApiError(error));
    return;
  }

  if (generation !== sessionGeneration) return;
  $("#recordBtn").classList.remove("thinking");
  $("#recordHint").textContent = "按住说话，松开发送";

  if (data.mode === "empty") {
    showToast(data.praiseCn || "没听清，再试一次？");
    return;
  }
  addBubble("user", data.transcript, "你");
  if (data.mode === "english") state.englishTurns += 1;
  openFeedback(data);
}

/* ── 反馈卡 ───────────────────────── */
function openFeedback(data) {
  $("#transcriptText").textContent = data.transcript;
  $("#praiseText").textContent = data.praiseCn;
  const tones = { clear: "清楚", natural: "自然", witty: "调侃" };
  $("#toneList").innerHTML = "";
  (data.betterExpressions || []).forEach((item, index) => {
    const card = document.createElement("div");
    card.className = `tone-card ${item.tone}`;
    const tag = document.createElement("span");
    tag.className = "tone-tag";
    tag.textContent = tones[item.tone] || "自然";
    const text = document.createElement("span");
    text.className = "tone-text";
    text.lang = "en";
    text.textContent = item.text;
    const play = document.createElement("button");
    play.className = "icon-btn";
    play.type = "button";
    play.setAttribute("aria-label", "播放");
    play.textContent = "🔊";
    play.addEventListener("click", () => speak(item.text));
    const fav = document.createElement("button");
    fav.className = "icon-btn";
    fav.type = "button";
    fav.setAttribute("aria-label", "收藏");
    fav.textContent = "☆";
    if (isFavorite(item)) {
      fav.classList.add("faved");
      fav.textContent = "★";
    }
    fav.addEventListener("click", () => {
      const faved = fav.classList.toggle("faved");
      fav.textContent = faved ? "★" : "☆";
      if (faved) saveFavorite(item);
      else removeFavorite(item);
    });
    card.append(tag, text, play, fav);
    $("#toneList").append(card);
    if (index === 0 && !state.bestExpression) state.bestExpression = item.text;
  });
  $("#toneNote").style.display = data.mode === "chinese" ? "none" : "";
  $("#continueBtn").textContent = data.mode === "chinese" || !data.betterExpressions?.length ? "再试一次 →" : "继续 →";
  $("#feedbackCard").classList.add("open");
  state.pendingTurn = data;
}

function closeFeedback() {
  $("#feedbackCard").classList.remove("open");
}

function continueConversation() {
  const data = state.pendingTurn;
  closeFeedback();
  if (!data) return;
  if (data.mode === "chinese" || data.degraded) {
    setScaffold(data.scaffold || state.scene.scaffold);
    return;
  }
  if (data.sessionDone) {
    finishSession(true);
    return;
  }
  if (data.goalDone && state.goalIndex < state.scene.goals.length - 1) {
    state.goalIndex += 1;
    updateGoalDots();
  } else if (data.goalDone) {
    finishSession(true);
    return;
  }
  if (data.nextPartnerEn) addBubble("partner", data.nextPartnerEn, state.scene.partnerRole, true);
  setScaffold(data.scaffold);
}

/* ── 结束与历史 ───────────────────── */
function finishSession(completed) {
  if (!state.scene) { go("home"); return; }
  if (state.finished) { go("end"); return; }
  state.finished = true;
  const session = {
    id: `s${Date.now()}`,
    theme: state.scene?.theme || "自由练习",
    date: new Date().toISOString(),
    completed,
    goalsTotal: state.scene?.goals?.length || 0,
    goalsDone: state.goalIndex + (completed ? 1 : 0),
    englishTurns: state.englishTurns,
    history: state.history,
  };
  if (!currentSessionSaved && state.history.length) {
    const sessions = readJson(KEYS.sessions, []);
    sessions.unshift(session);
    writeJson(KEYS.sessions, sessions.slice(0, 50));
    currentSessionSaved = true;
  }
  $("#endTitle").innerHTML = state.englishTurns
    ? `今天你说出了<br>${state.englishTurns} 句自己的英语`
    : "开口就是胜利，下次继续说";
  $("#highlightText").textContent = state.bestExpression ? `"${state.bestExpression}"` : "还没有收藏表达，下一轮试试";
  $("#highlightFrom").textContent = `来自 ${session.theme}`;
  $("#lightFeedback").textContent = buildLightFeedback();
  go("end");
}

function buildLightFeedback() {
  const words = state.history
    .filter((t) => t.role === "user")
    .reduce((total, t) => total + (String(t.text).match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).length, 0);
  if (!state.englishTurns) return "今天主要是热身，明天试着说出第一句完整的英文。";
  return `你一共说了约 ${words} 个英文单词，完成了 ${state.englishTurns} 轮表达。说得越来越顺了，明天继续。`;
}

function renderHistory() {
  const sessions = readJson(KEYS.sessions, []);
  $("#historyList").innerHTML = sessions.length ? sessions.map((s) => `
    <button class="scene-tile" type="button" data-session="${s.id}">
      <strong>${escapeHtml(s.theme)}${s.completed ? "" : "（未完成）"}</strong>
      <span>${new Date(s.date).toLocaleString("zh-CN")} · 目标 ${s.goalsDone}/${s.goalsTotal} · ${s.englishTurns} 轮开口</span>
    </button>`).join("") : '<p class="muted">还没有对话记录，去首页开始第一场吧。</p>';
  $("#historyList").querySelectorAll("[data-session]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const session = readJson(KEYS.sessions, []).find((s) => s.id === btn.dataset.session);
      if (session) renderReplay(session.theme, session.history);
    });
  });
}

/* ── 收藏 ─────────────────────────── */
function isFavorite(item) {
  const theme = state.scene?.theme || "";
  return readJson(KEYS.favorites, []).some((f) => f.text === item.text && f.theme === theme);
}

function saveFavorite(item) {
  const favorites = readJson(KEYS.favorites, []);
  if (isFavorite(item)) {
    showToast("这条已经收藏过了");
    return;
  }
  favorites.unshift({
    id: `f${Date.now()}`,
    text: item.text,
    tone: item.tone,
    theme: state.scene?.theme || "",
    date: new Date().toISOString(),
    context: state.history.slice(-8),
  });
  writeJson(KEYS.favorites, favorites.slice(0, 200));
  showToast("已收藏，可回到当时对话");
}

function removeFavorite(item) {
  const theme = state.scene?.theme || "";
  const favorites = readJson(KEYS.favorites, []);
  writeJson(KEYS.favorites, favorites.filter((f) => !(f.text === item.text && f.theme === theme)));
  showToast("已取消收藏");
}

function renderFavorites() {
  const favorites = readJson(KEYS.favorites, []);
  $("#favoriteList").innerHTML = favorites.length ? favorites.map((f) => `
    <div class="tone-card natural">
      <span class="tone-text" lang="en">${escapeHtml(f.text)}</span>
      <button class="icon-btn" type="button" data-replay="${f.id}" aria-label="回到当时对话">↩</button>
    </div>`).join("") : '<p class="muted">还没有收藏，对话时点 ☆ 留住好表达。</p>';
  $("#favoriteList").querySelectorAll("[data-replay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fav = readJson(KEYS.favorites, []).find((f) => f.id === btn.dataset.replay);
      if (fav) renderReplay(fav.theme, fav.context);
    });
  });
}

function renderReplay(title, history) {
  go("chat");
  sessionGeneration += 1;
  discardRecording();
  $("#chatSceneName").textContent = `${title} · 回放`;
  $("#chatStream").innerHTML = "";
  $("#goalDots").innerHTML = "";
  $("#subSceneRow").innerHTML = "";
  state.scene = null;
  (history || []).forEach((turn) => {
    const bubble = document.createElement("div");
    bubble.className = `bubble ${turn.role}`;
    bubble.textContent = turn.text;
    $("#chatStream").append(bubble);
  });
  $("#recordHint").textContent = "这是历史回放，返回首页开始新对话";
}

/* ── 事件绑定 ─────────────────────── */
document.querySelectorAll("[data-go]").forEach((btn) => btn.addEventListener("click", () => go(btn.dataset.go)));
$("#recordBtn").addEventListener("pointerdown", beginRecording);
window.addEventListener("pointerup", stopRecording);
window.addEventListener("pointercancel", stopRecording);
$("#continueBtn").addEventListener("click", continueConversation);
$("#endLink").addEventListener("click", () => finishSession(false));
$("#againBtn").addEventListener("click", () => go("home"));
$("#voiceEntryBtn").addEventListener("click", () => showToast("个人音色将在下一步接入，当前用系统发音"));
$("#favTodayBtn").addEventListener("click", () => {
  if (state.bestExpression) {
    saveFavorite({ text: state.bestExpression, tone: "natural" });
  } else {
    showToast("还没有可收藏的表达");
  }
});
renderHome();

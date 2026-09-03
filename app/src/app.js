import { phrases } from "./phrases.js";

const $ = (selector) => document.querySelector(selector);
const previewOffset = getPreviewOffset();
const currentDate = new Date();
currentDate.setDate(currentDate.getDate() + previewOffset);
const dayIndex = Math.floor(currentDate.getTime() / 86400000);
const wallpapers = [
  {
    name: "desk",
    src: "./assets/wallpaper-bg.png",
    overlayTop: "rgba(255,255,255,0.14)",
    overlayBottom: "rgba(24,58,49,0.5)",
  },
  {
    name: "commute",
    src: "./assets/wallpaper-rainy-window.jpg",
    overlayTop: "rgba(233,244,249,0.24)",
    overlayBottom: "rgba(31,68,88,0.54)",
  },
  {
    name: "focus",
    src: "./assets/wallpaper-laptop-focus.jpg",
    overlayTop: "rgba(255,245,238,0.2)",
    overlayBottom: "rgba(116,62,48,0.48)",
  },
  {
    name: "office",
    src: "./assets/wallpaper-office-light.jpg",
    overlayTop: "rgba(250,250,246,0.1)",
    overlayBottom: "rgba(29,32,39,0.58)",
  },
  {
    name: "city",
    src: "./assets/wallpaper-city-geometry.jpg",
    overlayTop: "rgba(245,249,250,0.18)",
    overlayBottom: "rgba(41,55,74,0.55)",
  },
  {
    name: "home",
    src: "./assets/wallpaper-home-calm.jpg",
    overlayTop: "rgba(255,255,248,0.12)",
    overlayBottom: "rgba(52,60,45,0.5)",
  },
];

const state = {
  phrase: getDailyPhrase(),
  wallpaper: wallpapers[dayIndex % wallpapers.length],
  listened: false,
  spoken: false,
  done: false,
  feedback: "",
  voice: null,
  deferredPrompt: null,
};

const recognition =
  window.SpeechRecognition || window.webkitSpeechRecognition
    ? new (window.SpeechRecognition || window.webkitSpeechRecognition)()
    : null;

if (recognition) {
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
}

function getDailyPhrase() {
  return phrases[dayIndex % phrases.length];
}

function getPreviewOffset() {
  const params = new URLSearchParams(window.location.search);
  const offset = Number.parseInt(params.get("day") || "0", 10);
  return Number.isFinite(offset) ? offset : 0;
}

function render() {
  const today = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(currentDate);

  $("#dateLabel").textContent =
    previewOffset === 0 ? today : `${today} · 预览 ${previewOffset > 0 ? "+" : ""}${previewOffset} 天`;
  $("#scenario").textContent = state.phrase.scenario;
  $("#phrase").textContent = state.phrase.phrase;
  $("#translation").textContent = state.phrase.translation;
  $("#wallpaperPhrase").textContent = state.phrase.phrase;
  $("#wallpaperCn").textContent = state.phrase.translation;
  $("#wallpaperPreview").dataset.wallpaper = state.wallpaper.name;
  $("#wallpaperImage").src = state.wallpaper.src;

  $("#listenHint").textContent = state.listened ? "已经听过" : "播放原声";
  $("#speakHint").textContent = state.spoken ? "已经开口" : "录下自己的版本";
  $("#doneHint").textContent = state.done ? "明天再来" : "今天到这里就好";

  $("#listenButton").classList.toggle("done", state.listened);
  $("#speakButton").classList.toggle("done", state.spoken);
  $("#doneButton").classList.toggle("done", state.done);

  if (state.feedback) {
    $("#feedbackText").textContent = state.feedback;
  } else if (state.done) {
    $("#feedbackText").textContent = `很好，今天只带走一句：${state.phrase.phrase}`;
  } else if (state.spoken) {
    $("#feedbackText").textContent = state.phrase.tip;
  } else if (state.listened) {
    $("#feedbackText").textContent = "现在照着说一遍。不求完美，只求真的发出声音。";
  }
}

function setupIosInstallHint() {
  const installCard = $("#iosInstall");
  const closeButton = $("#iosInstallClose");
  if (!installCard || !closeButton) return;

  const ua = window.navigator.userAgent;
  const isiOS = /iphone|ipad|ipod/i.test(ua);
  const isStandalone =
    window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  const dismissed = localStorage.getItem("ios-install-dismissed") === "true";

  if (isiOS && !isStandalone && !dismissed) {
    installCard.hidden = false;
  }

  closeButton.addEventListener("click", () => {
    localStorage.setItem("ios-install-dismissed", "true");
    installCard.hidden = true;
  });
}

function speakPhrase() {
  if (!window.speechSynthesis) {
    state.feedback = "当前浏览器不支持朗读，可以先自己读一遍。";
    render();
    return;
  }

  state.feedback = "";
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(state.phrase.phrase);
  utterance.lang = "en-US";
  utterance.voice = state.voice || chooseVoice();
  utterance.rate = 0.76;
  utterance.pitch = 1.04;
  utterance.volume = 1;
  window.speechSynthesis.speak(utterance);
  state.listened = true;
  render();
}

function chooseVoice() {
  if (!window.speechSynthesis) return null;

  const voices = window.speechSynthesis.getVoices();
  const englishVoices = voices.filter((voice) => /^en[-_]/i.test(voice.lang));

  const preferredNames = [
    "Google US English",
    "Microsoft Jenny",
    "Microsoft Aria",
    "Microsoft Ava",
    "Samantha",
    "Karen",
    "Moira",
    "Daniel",
  ];

  state.voice =
    preferredNames
      .map((name) => englishVoices.find((voice) => voice.name.includes(name)))
      .find(Boolean) ||
    englishVoices.find((voice) => /natural|online|premium/i.test(voice.name)) ||
    englishVoices.find((voice) => voice.lang === "en-US") ||
    englishVoices[0] ||
    null;

  return state.voice;
}

function startSpeaking() {
  state.listened = true;
  state.feedback = "";

  if (!recognition) {
    state.spoken = true;
    state.feedback = state.phrase.tip;
    render();
    return;
  }

  state.feedback = "正在听你说。说完后停一下即可。";
  render();
  recognition.start();
}

function finishToday() {
  state.done = true;
  state.feedback = "";
  localStorage.setItem(
    "one-sentence-progress",
    JSON.stringify({
      date: new Date().toISOString().slice(0, 10),
      phrase: state.phrase.phrase,
      completedAt: new Date().toISOString(),
    }),
  );
  render();
}

async function downloadWallpaper() {
  const canvas = $("#wallpaperCanvas");
  const ctx = canvas.getContext("2d");
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = state.wallpaper.src;

  await image.decode();
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  const overlay = ctx.createLinearGradient(0, 0, 0, canvas.height);
  overlay.addColorStop(0, state.wallpaper.overlayTop);
  overlay.addColorStop(1, state.wallpaper.overlayBottom);
  ctx.fillStyle = overlay;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(0,0,0,0.32)";
  ctx.shadowBlur = 24;
  ctx.font = "700 38px system-ui, sans-serif";
  ctx.fillText("Today", 90, 1370);
  wrapText(ctx, state.phrase.phrase, 90, 1450, 900, 80, "800 74px system-ui, sans-serif");
  ctx.font = "400 38px system-ui, sans-serif";
  ctx.fillText(state.phrase.translation, 90, 1680);

  const link = document.createElement("a");
  link.download = `one-sentence-${state.wallpaper.name}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, font) {
  ctx.font = font;
  const words = text.split(" ");
  let line = "";

  words.forEach((word, index) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else {
      line = testLine;
    }

    if (index === words.length - 1) {
      ctx.fillText(line, x, y);
    }
  });
}

$("#listenButton").addEventListener("click", speakPhrase);
$("#speakButton").addEventListener("click", startSpeaking);
$("#doneButton").addEventListener("click", finishToday);
$("#downloadWallpaper").addEventListener("click", downloadWallpaper);

if (recognition) {
  recognition.addEventListener("result", (event) => {
    const transcript = event.results[0][0].transcript;
    state.spoken = true;
    state.feedback = `你说出了：${transcript}。${state.phrase.tip}`;
    render();
  });

  recognition.addEventListener("error", () => {
    state.spoken = true;
    state.feedback = state.phrase.tip;
    render();
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  state.deferredPrompt = event;
  $("#installButton").style.display = "grid";
});

$("#installButton").addEventListener("click", async () => {
  if (!state.deferredPrompt) return;
  state.deferredPrompt.prompt();
  await state.deferredPrompt.userChoice;
  state.deferredPrompt = null;
  $("#installButton").style.display = "none";
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js");
}

if (window.speechSynthesis) {
  chooseVoice();
  window.speechSynthesis.addEventListener("voiceschanged", chooseVoice);
}

setupIosInstallHint();
render();

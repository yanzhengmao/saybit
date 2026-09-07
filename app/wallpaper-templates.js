const wallpaperTemplates = [
  {
    background(context, width, height) {
      context.fillStyle = "#315d4d";
      context.fillRect(0, 0, width, height);
    },
    text: "#dfece5",
    subtext: "#f5f1e8",
  },
  {
    background(context, width, height) {
      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#204b49");
      gradient.addColorStop(0.55, "#4c7d70");
      gradient.addColorStop(1, "#d0ad78");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    },
    text: "#fffaf0",
    subtext: "#f7ead7",
  },
  {
    background(context, width, height) {
      const gradient = context.createLinearGradient(0, height, width, 0);
      gradient.addColorStop(0, "#9c654f");
      gradient.addColorStop(0.5, "#d2a46f");
      gradient.addColorStop(1, "#f0ddbd");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    },
    text: "#fffaf0",
    subtext: "#fff4df",
  },
];

function drawWrappedText(context, text, left, top, maxWidth, lineHeight) {
  let line = "";
  let y = top;
  for (const word of text.split(" ")) {
    const nextLine = line ? `${line} ${word}` : word;
    if (line && context.measureText(nextLine).width > maxWidth) {
      context.fillText(line, left, y);
      line = word;
      y += lineHeight;
    } else {
      line = nextLine;
    }
  }
  context.fillText(line, left, y);
  return y;
}

document.addEventListener(
  "click",
  async (event) => {
    const button = event.target.closest('[data-action="export"]');
    if (!button) return;

    try {
      const response = await fetch("./sentences.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`sentences.json HTTP ${response.status}`);
      const sentences = await response.json();
      const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
      const start = localStorage.getItem("saybit-banter-program-start") || today;
      const todayTime = new Date(`${today}T00:00:00+08:00`).getTime();
      const startTime = new Date(`${start}T00:00:00+08:00`).getTime();
      const day = Math.max(0, Math.floor((todayTime - startTime) / 86400000));
      const sentence = sentences[day % sentences.length];
      const canvas = document.createElement("canvas");
      canvas.width = 2532;
      canvas.height = 1170;

      const context = canvas.getContext("2d");
      const template = wallpaperTemplates[day % wallpaperTemplates.length];
      template.background(context, canvas.width, canvas.height);

      const left = 190;
      const top = 245;
      const maxWidth = 2150;
      context.fillStyle = template.text;
      context.font = "700 88px system-ui, sans-serif";
      const lastLineY = drawWrappedText(context, sentence.en, left, top, maxWidth, 116);

      context.fillStyle = template.subtext;
      context.font = "400 46px system-ui, sans-serif";
      context.fillText(sentence.cn, left, lastLineY + 105);
      context.font = "700 32px system-ui, sans-serif";
      context.fillText("SAYBIT", left, 1000);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const link = document.createElement("a");
        link.download = `saybit-${new Date().toISOString().slice(0, 10)}.png`;
        link.href = URL.createObjectURL(blob);
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      }, "image/png");
    } catch (error) {
      console.error("[Saybit] wallpaper export failed", error);
      const notice = document.querySelector("[data-notice]");
      if (notice) notice.textContent = "壁纸导出失败，请稍后重试。";
    }
  },
  true,
);

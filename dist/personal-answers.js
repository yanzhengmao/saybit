(function () {
  const storageKey = "saybit-personal-answers-v1";
  const legacyStorageKey = "saybit-personal-answer-preview";
  const clientIdKey = "saybit-client-id";
  const productionApiOrigin = "https://one-sentence-english.pages.dev";

  function escapePreviewHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function readStore() {
    try {
      const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey) || "{}";
      const value = JSON.parse(stored);
      Object.keys(value).forEach((question) => {
        if (!Array.isArray(value[question])) {
          value[question] = value[question]?.english
            ? [{ id: `legacy-${Date.now()}`, ...value[question] }]
            : [];
        }
      });
      return value;
    } catch {
      return {};
    }
  }

  function writeStore(store) {
    localStorage.setItem(storageKey, JSON.stringify(store));
  }

  function answersFor(question) {
    return readStore()[question] || [];
  }

  function saveAnswers(question, answers) {
    const store = readStore();
    store[question] = answers;
    writeStore(store);
  }

  function currentLesson() {
    try {
      const sentence = activeSentence();
      return { sentence, lesson: curriculum[sentence.id] };
    } catch {
      return { sentence: null, lesson: null };
    }
  }

  function syncFavorite(answer, selected) {
    try {
      const key = "saybit-favorite-sentences";
      const favorites = JSON.parse(localStorage.getItem(key) || "[]");
      const { sentence, lesson } = currentLesson();
      const filtered = favorites.filter(
        (item) => !(item.source === "personal-answer" && item.personalAnswerId === answer.id),
      );
      if (selected && sentence) {
        filtered.push({
          favoriteId: `personal:${answer.id}`,
          en: answer.english,
          cn: answer.chinese,
          context: `${sentence.sceneTitle} · 我的表达`,
          sentenceId: sentence.id,
          questionEn: lesson?.question || "",
          source: "personal-answer",
          personalAnswerId: answer.id,
        });
      }
      localStorage.setItem(key, JSON.stringify(filtered));
    } catch {
      // The preview remains usable when storage is unavailable.
    }
  }

  function clientId() {
    let value = localStorage.getItem(clientIdKey);
    if (!value) {
      value = typeof window.crypto?.randomUUID === "function" ? window.crypto.randomUUID() : `client-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(clientIdKey, value);
    }
    return value;
  }

  function beginProgress(note) {
    note.textContent = "正在翻译你的表达…";
    const timers = [
      setTimeout(() => { note.textContent = "模型有点忙，仍在继续…"; }, 8000),
      setTimeout(() => { note.textContent = "正在完成语义完整性检查…"; }, 25000),
    ];
    return () => timers.forEach(clearTimeout);
  }

  function translationApiUrl() {
    try {
      if (window.Capacitor?.isNativePlatform?.()) {
        return `${productionApiOrigin}/api/translate-answer`;
      }
    } catch {
      // Fall through to the same-origin web endpoint.
    }
    return "/api/translate-answer";
  }

  async function translateAnswer(chinese, question, questionCn, tone = "natural") {
    const { sentence, lesson } = currentLesson();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 60000);
    let response;
    try {
      response = await fetch(translationApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Saybit-Client": clientId() },
        signal: controller.signal,
        body: JSON.stringify({
          answerCn: chinese,
          questionEn: question,
          questionCn,
          scene: sentence?.scene || "",
          goal: lesson?.goal || "",
          vocabulary: sentence?.vocabulary?.map((item) => item.word) || [],
          tone,
        }),
      });
    } catch (error) {
      if (error.name === "AbortError") throw new Error("生成超时，请再试一次。");
      throw error;
    } finally {
      clearTimeout(timeout);
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.english) {
      throw new Error(data.error?.message || "暂时没能生成英文，请稍后重试。");
    }
    return data.english;
  }

  function answerItemHtml(answer, index, total) {
    const collapsed = total > 2 && index < total - 2;
    return `<article class="personal-answer-item${collapsed ? " older-answer" : ""}" data-personal-id="${escapePreviewHtml(answer.id)}">
      <span>我的表达</span>
      <div class="personal-answer-result">
        <strong>${escapePreviewHtml(answer.english)}</strong>
        <p>${escapePreviewHtml(answer.chinese)}</p>
      </div>
      <div class="personal-answer-actions">
        <button data-personal-action="speak" aria-label="播放我的表达">▶</button>
        <button class="personal-save${answer.favorite ? " saved" : ""}" data-personal-action="save" aria-label="收藏我的表达">${answer.favorite ? "★" : "☆"}</button>
        <button class="personal-more" data-personal-action="edit">修改</button>
        <button class="personal-more delete" data-personal-action="delete">删除</button>
      </div>
      <div class="personal-rewrite"><span>换一种说法</span><button data-personal-action="rewrite-natural">自然</button><button data-personal-action="rewrite-polite">更礼貌</button><button data-personal-action="rewrite-playful">更嘴强</button></div>
      <div class="personal-answer-editor">
        <label><span>修改中文原意</span><small>最多 120 字</small></label>
        <textarea maxlength="120">${escapePreviewHtml(answer.chinese)}</textarea>
        <button class="personal-answer-generate" data-personal-action="update">重新生成英文</button>
      </div>
    </article>`;
  }

  function creatorHtml(question, questionCn) {
    return `<article class="personal-answer-card" data-personal-question="${escapePreviewHtml(question)}" data-personal-question-cn="${escapePreviewHtml(questionCn)}">
      <span>我的表达</span>
      <div class="personal-answer-entry">
        <p>示例里没有我想说的话</p>
        <button class="personal-answer-open" data-personal-action="open">＋ 新增我的表达</button>
      </div>
      <div class="personal-answer-editor">
        <label><span>用中文写下你真正想说的话</span><small>最多 120 字</small></label>
        <textarea maxlength="120" placeholder="例如：不了，我太累了。"></textarea>
        <button class="personal-answer-generate" data-personal-action="generate">生成并新增英文回答</button>
        <p class="personal-answer-note">将结合当前问题“${escapePreviewHtml(questionCn || question)}”和当天场景生成自然英文。</p>
      </div>
    </article>`;
  }

  function personalGroupHtml(question, questionCn) {
    const answers = answersFor(question);
    const hiddenCount = Math.max(0, answers.length - 2);
    return `<div class="personal-answer-group" data-personal-question="${escapePreviewHtml(question)}" data-personal-question-cn="${escapePreviewHtml(questionCn)}">
      ${hiddenCount ? `<button class="older-answer-toggle" data-personal-action="show-all">查看更早的 ${hiddenCount} 条表达</button>` : ""}
      ${answers.map((answer, index) => answerItemHtml(answer, index, answers.length)).join("")}
      ${creatorHtml(question, questionCn)}
    </div>`;
  }

  function renderGroup(group) {
    const question = group.dataset.personalQuestion;
    const questionCn = group.dataset.personalQuestionCn;
    group.outerHTML = personalGroupHtml(question, questionCn);
  }

  window.SaybitPersonalAnswers = { render: personalGroupHtml };

  function speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  }

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-personal-action]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();

    const group = button.closest(".personal-answer-group");
    if (!group) return;
    const question = group.dataset.personalQuestion;
    const action = button.dataset.personalAction;
    const creator = button.closest(".personal-answer-card");
    const item = button.closest(".personal-answer-item");

    if (action === "show-all") {
      group.classList.add("show-all");
      button.remove();
      return;
    }

    if (action === "open" && creator) {
      const opening = !creator.classList.contains("open");
      creator.classList.toggle("open", opening);
      if (opening) setTimeout(() => creator.querySelector("textarea")?.focus(), 50);
      return;
    }

    if (action === "generate" && creator) {
      const chinese = creator.querySelector("textarea").value.trim();
      if (!chinese) {
        creator.querySelector("textarea").focus();
        return;
      }
      const note = creator.querySelector(".personal-answer-note");
      button.disabled = true;
      button.textContent = "正在生成…";
      const stopProgress = beginProgress(note);
      try {
        const english = await translateAnswer(chinese, question, group.dataset.personalQuestionCn);
        const answers = answersFor(question);
        answers.push({ id: `personal-${Date.now()}`, chinese, english, favorite: false });
        saveAnswers(question, answers);
        renderGroup(group);
      } catch (error) {
        button.disabled = false;
        button.textContent = "生成并新增英文回答";
        note.textContent = error.message;
      } finally {
        stopProgress();
      }
      return;
    }

    if (!item) return;
    const id = item.dataset.personalId;
    const answers = answersFor(question);
    const index = answers.findIndex((answer) => answer.id === id);
    if (index < 0) return;
    const answer = answers[index];

    if (action.startsWith("rewrite-")) {
      const tone = action.slice("rewrite-".length);
      const rewriteButtons = [...item.querySelectorAll(".personal-rewrite button")];
      let note = item.querySelector(".personal-answer-note");
      if (!note) {
        note = document.createElement("p");
        note.className = "personal-answer-note";
        item.append(note);
      }
      rewriteButtons.forEach((itemButton) => { itemButton.disabled = true; });
      const stopProgress = beginProgress(note);
      try {
        const english = await translateAnswer(answer.chinese, question, group.dataset.personalQuestionCn, tone);
        answers.push({ id: `personal-${Date.now()}`, chinese: answer.chinese, english, tone, favorite: false });
        saveAnswers(question, answers);
        renderGroup(group);
      } catch (error) {
        note.textContent = error.message;
        rewriteButtons.forEach((itemButton) => { itemButton.disabled = false; });
      } finally {
        stopProgress();
      }
      return;
    }

    if (action === "speak") speak(answer.english);

    if (action === "save") {
      answer.favorite = !answer.favorite;
      syncFavorite(answer, answer.favorite);
      saveAnswers(question, answers);
      button.classList.toggle("saved", answer.favorite);
      button.textContent = answer.favorite ? "★" : "☆";
    }

    if (action === "edit") {
      const opening = !item.classList.contains("open");
      item.classList.toggle("open", opening);
      button.textContent = opening ? "收起" : "修改";
      if (opening) setTimeout(() => item.querySelector("textarea")?.focus(), 50);
    }

    if (action === "update") {
      const chinese = item.querySelector("textarea").value.trim();
      if (!chinese) return;
      button.disabled = true;
      button.textContent = "正在重新生成…";
      try {
        const english = await translateAnswer(chinese, question, group.dataset.personalQuestionCn);
        const wasFavorite = answer.favorite;
        if (wasFavorite) syncFavorite(answer, false);
        answer.chinese = chinese;
        answer.english = english;
        answer.favorite = wasFavorite;
        if (wasFavorite) syncFavorite(answer, true);
        saveAnswers(question, answers);
        renderGroup(group);
      } catch (error) {
        button.disabled = false;
        button.textContent = "重新生成英文";
        let errorNote = item.querySelector(".personal-answer-note");
        if (!errorNote) {
          errorNote = document.createElement("p");
          errorNote.className = "personal-answer-note";
          item.querySelector(".personal-answer-editor").append(errorNote);
        }
        errorNote.textContent = error.message;
      }
    }

    if (action === "delete") {
      if (answer.favorite) syncFavorite(answer, false);
      answers.splice(index, 1);
      saveAnswers(question, answers);
      renderGroup(group);
    }
  }, true);

})();

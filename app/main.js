const app = document.querySelector("#app");

const keys = {
  dailyComplete: "dailyComplete",
  history: "historyRecords",
  favorites: "favoriteIds",
  favoriteSentences: "saybit-favorite-sentences",
  favoriteWords: "saybit-favorite-words",
  slow: "saybit-slow",
  programStart: "saybit-banter-program-start",
  selectedScene: "saybit-selected-scene",
  userVoice: "saybit-user-voice",
  partnerVoice: "saybit-partner-voice",
};

let sentences = [];
let reviewSentenceId = null;
let selectedSceneId = localStorage.getItem(keys.selectedScene) || "badminton-banter";
let recorder = null;
let recordingChunks = [];
let recordingUrl = null;
let loadedVoices = [];
let activeStudyTab = "learn";
let pendingReviewTarget = null;
const learningSteps = new Map(readJson("saybit-learning-steps", []).filter(item => Array.isArray(item) && Number.isInteger(item[1]) && item[1]>=0 && item[1]<=4));
const directoryStates = new Map();
const assessments = new Map();
let recordingGeneration = 0;
let recordingPending = false;
let recordingOwner = null;
const curriculum = {
  "badminton-01": { goal:"加入比赛并介绍自己的水平", question:"What level do you play at?", questionCn:"你通常打什么水平？", variants:["Have you played before?","How long have you been playing?","Would you say you're intermediate?"], answers:[{"label":"能回答","en":"I'm an intermediate player.","cn":"我是中级水平。"},{"label":"说自然","en":"I'd say I'm around intermediate level.","cn":"我觉得自己差不多是中级。"},{"label":"有个性","en":"Intermediate on a good day. Beginner after lunch.","cn":"状态好是中级，吃完午饭就是初学者。"}], transfer:"用自己的水平和球龄回答，再反问：What about you?", test:["Do you want to join us?","Singles or doubles?","How long have you been playing?"], humor:[{"type":"轻松吐槽","en":"You brought a racket. That's a promising start.","cn":"你至少带了球拍，开局很有希望。"},{"type":"轻松吐槽","en":"Two years? Your footwork kept that quiet.","cn":"打两年了？你的步法藏得真深。"},{"type":"自信开麦","en":"I warm up fast. Winning takes a little longer.","cn":"我热身很快，赢球稍微久一点。"},{"type":"自信开麦","en":"I'm better than I look. Low bar, I know.","cn":"我比看起来厉害。虽然这标准确实不高。"}] },
  "badminton-02": { goal:"确认场地、发球和比分", question:"What's the score?", questionCn:"现在比分是多少？", variants:["Who's serving?","Was that in or out?","Do we switch sides?"], answers:[{"label":"能回答","en":"It's eighteen-sixteen.","cn":"现在是18比16。"},{"label":"说自然","en":"Eighteen-sixteen. It's your serve.","cn":"18比16，该你发球。"},{"label":"有个性","en":"Eighteen-sixteen. You were happier before you asked.","cn":"18比16。你问之前心情还挺好的。"}], transfer:"把比分换成自己的数字，并补充轮到谁发球。", test:["Who's serving?","Was that out?","Which side are you on?"], humor:[{"type":"轻松吐槽","en":"That was out. Very, very out.","cn":"那球出界了，出得非常彻底。"},{"type":"轻松吐槽","en":"Your serve had travel plans.","cn":"你这发球看来另有旅行计划。"},{"type":"自信开麦","en":"Pressure? I thought this was the warm-up.","cn":"压力？我以为这还在热身。"},{"type":"自信开麦","en":"Keep the score. I'll keep the lead.","cn":"你负责记分，我负责领先。"}] },
  "badminton-03": { goal:"识别并描述常见球路", question:"What shot was that?", questionCn:"刚才那是什么球？", variants:["Was that a clear or a lift?","Can you play a drop shot?","Where were you aiming?"], answers:[{"label":"能回答","en":"That was a drop shot.","cn":"那是一个吊球。"},{"label":"说自然","en":"I was trying to play a tight drop shot.","cn":"我刚才想打一个贴网吊球。"},{"label":"有个性","en":"It was supposed to be a drop shot. The idea was better than the shot.","cn":"本来想打吊球，想法比球打得好。"}], transfer:"把 drop shot 换成 clear、flat drive 或 smash。", test:["Why do you keep driving?","Can you hit a deep clear?","Where are you aiming?"], humor:[{"type":"轻松吐槽","en":"Another flat drive? Mix it up a little.","cn":"又是平抽？稍微换点花样吧。"},{"type":"轻松吐槽","en":"Nice drop shot. Shame it didn't drop.","cn":"吊球不错，可惜它没吊下来。"},{"type":"自信开麦","en":"I don't repeat shots. I build suspense.","cn":"我不是重复球路，我是在制造悬念。"},{"type":"自信开麦","en":"That clear landed exactly where I almost planned.","cn":"那记高远球几乎精准落在我计划的位置。"}] },
  "badminton-04": { goal:"描述技术动作并回应建议", question:"Why did you miss that smash?", questionCn:"刚才那个杀球为什么没打到？", variants:["Was the contact point too low?","How can I improve my smash?","Was my timing late?"], answers:[{"label":"能回答","en":"My timing was late.","cn":"我的击球时机晚了。"},{"label":"说自然","en":"I made contact too late and lost control.","cn":"我击球太晚，所以失去了控制。"},{"label":"有个性","en":"My confidence arrived before my timing did.","cn":"我的自信先到了，击球时机还没跟上。"}], transfer:"用 too early、too low 或 too much power 解释一次失误。", test:["Where should the contact point be?","Did you follow through?","How can I get more accuracy?"], humor:[{"type":"轻松吐槽","en":"Big swing. Tiny contact problem.","cn":"挥拍很有气势，就是没碰到球。"},{"type":"轻松吐槽","en":"The air felt that one.","cn":"空气结结实实挨了你一下。"},{"type":"自信开麦","en":"The next smash is the real one.","cn":"下一拍才是真正的杀球。"},{"type":"自信开麦","en":"I was saving the good timing for match point.","cn":"我把最好的击球时机留给赛点。"}] },
  "badminton-05": { goal:"处理网前球和前后场分工", question:"Can you cover the front court?", questionCn:"你能负责前场吗？", variants:["Who's taking the back?","Can you keep it low?","Should I stay at the net?"], answers:[{"label":"能回答","en":"Sure, I've got the front.","cn":"可以，前场交给我。"},{"label":"说自然","en":"I've got the front. You cover the back court.","cn":"我负责前场，你守后场。"},{"label":"有个性","en":"I've got the front. Nothing gets past me twice.","cn":"前场交给我，同一个球休想过我两次。"}], transfer:"把 front 换成 back，并安排搭档的位置。", test:["Can you stay at the net?","Who covers the back?","Should we switch?"], humor:[{"type":"轻松吐槽","en":"The net isn't on our team, you know.","cn":"你知道球网不是我们队的吧。"},{"type":"轻松吐槽","en":"Keep it low—not that low.","cn":"把球压低，但也不用这么低。"},{"type":"自信开麦","en":"Put me at the net. I'll handle the traffic.","cn":"让我守网前，这里的交通我来管。"},{"type":"自信开麦","en":"Front court secured. You're welcome.","cn":"前场已封锁，不用谢。"}] },
  "badminton-06": { goal:"完成双打沟通和轮转", question:"Was that yours or mine?", questionCn:"刚才那个球是你的还是我的？", variants:["Should we play side by side?","Can you switch with me?","Why did you leave that?"], answers:[{"label":"能回答","en":"I thought you had it.","cn":"我以为你会接。"},{"label":"说自然","en":"That was mine. I'll call it earlier next time.","cn":"那是我的，下次我会早点喊。"},{"label":"有个性","en":"It was ours until we both left it.","cn":"本来是我们的，直到我们俩都没接。"}], transfer:"分别练习 Mine、Yours、Leave it 和 Switch。", test:["Can you cover me?","Should we rotate?","Who takes the middle?"], humor:[{"type":"轻松吐槽","en":"It's doubles. I'm allowed to touch the shuttle too.","cn":"这是双打，我应该也能碰一下球吧。"},{"type":"轻松吐槽","en":"Great teamwork. We both watched it land.","cn":"配合真好，我们俩一起看着它落地。"},{"type":"自信开麦","en":"I don't steal shots. I rescue them.","cn":"我不是抢球，我是在抢救它们。"},{"type":"自信开麦","en":"You cover the court. I'll cover the highlights.","cn":"你负责覆盖场地，我负责贡献高光。"}] },
  "badminton-07": { goal:"完成随机球场交流并继续对话", question:"Do you want one more game?", questionCn:"还要再打一局吗？", variants:["What should we change next game?","Who won that one?","Are you ready for a rematch?"], answers:[{"label":"能回答","en":"Sure, one more game.","cn":"好，再来一局。"},{"label":"说自然","en":"Sure. Let's switch sides and play one more.","cn":"好，我们换边再来一局。"},{"label":"有个性","en":"Absolutely. I can't let you remember that win for too long.","cn":"当然，不能让你记着刚才那场胜利太久。"}], transfer:"回答后补充一个安排，并用 What about you? 或 Ready? 继续对话。", test:["What level are you?","What's the score?","What shot was that?","Can you cover the front?","Was that yours or mine?"], humor:[{"type":"轻松吐槽","en":"You won by one point. Stay humble.","cn":"你就赢一分，先保持谦虚。"},{"type":"轻松吐槽","en":"Should I book your press conference now?", "cn":"要不要现在就帮你订赛后发布会？"},{"type":"自信开麦","en":"I play better in rematches. Convenient, right?","cn":"我重赛时发挥更好，很巧吧？"},{"type":"自信开麦","en":"That wasn't my best game. You should be worried.","cn":"刚才还不是我的最佳状态，你该担心了。"}] }
};
const questionTranslations = {
  "Have you played before?":"你以前打过吗？","How long have you been playing?":"你打多久了？","Would you say you're intermediate?":"你觉得自己是中级水平吗？","Do you want to join us?":"你想加入我们吗？","Singles or doubles?":"单打还是双打？",
  "Who's serving?":"谁发球？","Was that in or out?":"刚才那个球界内还是界外？","Do we switch sides?":"我们要换边吗？","Was that out?":"刚才出界了吗？","Which side are you on?":"你在哪一边？",
  "Was that a clear or a lift?":"刚才是高远球还是挑球？","Can you play a drop shot?":"你会打吊球吗？","Where were you aiming?":"你刚才瞄准哪里？","Why do you keep driving?":"你为什么一直打平抽？","Can you hit a deep clear?":"你能打一个后场高远球吗？",
  "Was the contact point too low?":"击球点是不是太低了？","How can I improve my smash?":"我该怎么改进杀球？","Was my timing late?":"我的击球时机晚了吗？","Where should the contact point be?":"击球点应该在哪里？","Did you follow through?":"你完成随挥了吗？","How can I get more accuracy?":"怎样才能打得更准？",
  "Who's taking the back?":"谁负责后场？","Can you keep it low?":"你能把球压低吗？","Should I stay at the net?":"我应该守在网前吗？","Can you stay at the net?":"你能守网前吗？","Who covers the back?":"谁守后场？","Should we switch?":"我们要换位吗？",
  "Should we play side by side?":"我们应该左右站位吗？","Can you switch with me?":"你能和我换位吗？","Why did you leave that?":"你为什么没接那个球？","Can you cover me?":"你能帮我补位吗？","Should we rotate?":"我们应该轮转吗？","Who takes the middle?":"中间的球谁接？",
  "What should we change next game?":"下一局我们应该调整什么？","Who won that one?":"刚才那局谁赢了？","Are you ready for a rematch?":"准备好再来一局了吗？","What level are you?":"你是什么水平？","What's the score?":"比分是多少？","What shot was that?":"刚才那是什么球？","Can you cover the front?":"你能负责前场吗？","Was that yours or mine?":"刚才那个球是你的还是我的？"
};

function questionCn(text) {
  return questionTranslations[text] || "场景提问";
}

function installExtraCourses() {
  (window.extraCoursePacks || []).forEach((pack) => {
    pack.days.forEach((day, index) => {
      const [goal, question, questionCnText, variants, answerEn, answerCn, transfer, words, fun] = day;
      const id = `${pack.id}-${String(index + 1).padStart(2, "0")}`;
      const normalizedVariants = variants.map((item) => typeof item === "string" ? [item, `同义问法：${questionCnText}`] : item);
      const variantQuestions = normalizedVariants.map(([en]) => en);
      normalizedVariants.forEach(([en, cn]) => { questionTranslations[en] = cn; });
      questionTranslations[question] = questionCnText;
      curriculum[id] = {
        goal,
        question,
        questionCn: questionCnText,
        variants: variantQuestions,
        answers: ["能回答", "说自然", "有个性"].map((label, answerIndex) => ({ label, en: answerEn[answerIndex], cn: answerCn[answerIndex] })),
        transfer,
        test: [question, ...variantQuestions],
        humor: fun.map((item, funIndex) => {
          const [en, cn] = item.split("|");
          return { type: funIndex < 2 ? "轻松吐槽" : "自信开麦", en, cn };
        }),
      };
      const prompts = [[question, questionCnText, answerEn[1], answerCn[1]], [normalizedVariants[0][0], normalizedVariants[0][1], answerEn[0], answerCn[0]], [normalizedVariants[1][0], normalizedVariants[1][1], answerEn[2], answerCn[2]]];
      const vocabulary = words.map((item) => { const [word, meaning] = item.split("|"); return { word, meaning }; });
      sentences.push({
        id,
        sceneId: pack.id,
        scene: `${pack.name} · ${pack.subtitle}`,
        sceneTitle: goal,
        sceneDay: index + 1,
        sceneDuration: 7,
        tone: pack.tone,
        en: question,
        cn: questionCnText,
        dialogue: prompts.flatMap(([q, qc, a, ac]) => [
          { speaker: pack.partner, role: "partner", en: q, cn: qc },
          { speaker: "你", role: "user", en: a, cn: ac },
        ]),
        dailyExpressions: curriculum[id].humor.slice(0, 2),
        phrase: answerEn,
        vocabulary,
      });
    });
  });
}

function alignCourses() {
  const savedWords = readJson(keys.favoriteWords, []);
  savedWords.forEach(item => {
    const origin = sentences.find(s => s.id === item.sentenceId || s.vocabulary.some(v => v.word === item.word));
    if (origin) { item.scene = origin.scene.split("·")[0].trim(); item.sentenceId = origin.id; }
  });
  localStorage.setItem(keys.favoriteWords, JSON.stringify(savedWords));
  window.courseAlignment.forEach((rows, index) => {
    const sentence = sentences[index];
    const lesson = curriculum[sentence.id];
    const pairs = rows.slice(0, 3);
    pairs.forEach(([q, cn]) => { questionTranslations[q] = cn; });
    lesson.variants = pairs.map(row => row[0]);
    lesson.answers = [...lesson.answers, ...pairs.slice(1).map(([q, , en, cn]) => ({ label: "继续回答", en, cn: `${q}：${cn}` }))];
    lesson.test = pairs.map(row => row[0]);
    sentence.sceneTitle = lesson.goal;
    sentence.dialogue = pairs.flatMap(([q, cn, en, answerCn]) => [
      { speaker: "球友", role: "partner", en: q, cn },
      { speaker: "你", role: "user", en, cn: answerCn }
    ]);
    sentence.vocabulary = rows[3].map(entry => { const [word, meaning] = entry.split("|"); return { word, meaning }; });
    sentence.phrase = pairs.map(row => row[2]);
  });
  curriculum["badminton-07"].test = sceneSentences("badminton-banter").flatMap((item) => curriculum[item.id].test);
}

function migrateFavorites() {
  const lines = readJson(keys.favoriteSentences, []).filter(item => typeof item.en === "string");
  readJson(keys.favorites, []).forEach(id => {
    const sentence = sentences.find(item => item.id === id);
    if (sentence && !lines.some(item => item.en === sentence.en)) lines.push({ en: sentence.en, cn: sentence.cn, sentenceId: id, context: sentence.scene, scene: sentence.scene.split("·")[0].trim() });
  });
  lines.forEach(item => { if (!item.favoriteId) item.favoriteId = item.source === "personal-answer" && item.personalAnswerId ? `personal:${item.personalAnswerId}` : `line:${item.sentenceId || "unknown"}:${item.context || "例句"}:${item.en}`; });
  localStorage.setItem(keys.favoriteSentences, JSON.stringify(lines));
  // Retain legacy data for unknown courses; known IDs have been migrated.
  localStorage.setItem(keys.favorites, JSON.stringify(readJson(keys.favorites, []).filter(id => !sentences.some(s => s.id === id))));
}
const isProPreview = new URLSearchParams(location.search).get("pro") === "preview";
const revealedSentenceIds = new Set();
const visibleRecallIds = new Set();
const expandedSentenceIds = new Set();

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : fallback;
    return Array.isArray(fallback) ? (Array.isArray(parsed) ? parsed.filter(item => item != null) : fallback) : parsed;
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

function programStartDate(sceneId = selectedSceneId, persist = true) {
  const storageKey = sceneId === "badminton-banter" ? keys.programStart : `${keys.programStart}:${sceneId}`;
  let startDate = localStorage.getItem(storageKey);
  if (!startDate || !/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !Number.isFinite(Date.parse(startDate))) {
    startDate = dateKey();
    if (persist) localStorage.setItem(storageKey, startDate);
  }
  return startDate;
}

function dayNumber(sceneId = selectedSceneId, persist = sceneId === selectedSceneId) {
  const todayTime = new Date(`${dateKey()}T00:00:00+08:00`).getTime();
  const startTime = new Date(`${programStartDate(sceneId, persist)}T00:00:00+08:00`).getTime();
  return Math.max(0, Math.floor((todayTime - startTime) / 86400000));
}

function todaySentence() {
  const sceneItems = sceneSentences(selectedSceneId);
  const available = sceneItems.length ? sceneItems : sceneSentences("badminton-banter");
  return available[dayNumber(available[0].sceneId) % available.length];
}

function isSentenceUnlocked(sentence) {
  const sceneItems = sceneSentences(sentence.sceneId);
  const index = sceneItems.findIndex((item) => item.id === sentence.id);
  return index >= 0 && index <= Math.min(dayNumber(sentence.sceneId, false), sceneItems.length - 1);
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

function lineFavoriteId(en, context) {
  return `line:${activeSentence().id}:${context}:${en}`;
}

function renderLineFavorite(en, cn, context = "例句") {
  const favoriteId = lineFavoriteId(en, context);
  const selected = readJson(keys.favoriteSentences, []).some((item) => item.favoriteId === favoriteId || (!item.favoriteId && item.en === en));
  return `<button class="line-favorite ${selected ? "selected" : ""}" data-action="favorite-line" data-favorite-id="${escapeHtml(favoriteId)}" data-en="${escapeHtml(en)}" data-cn="${escapeHtml(cn)}" data-context="${escapeHtml(context)}" aria-label="${selected ? "取消收藏" : "收藏"}：${escapeHtml(en)}">${selected ? "★" : "☆"}</button>`;
}

function renderExpressionList(sentence) {
  return sentence.dailyExpressions
    .map(
      (expression) => `
        <li>
          <div><strong>${escapeHtml(expression.en)}</strong><span>${escapeHtml(expression.cn)}</span></div>
          ${renderLineFavorite(expression.en, expression.cn, "补充表达")}
        </li>
      `,
    )
    .join("");
}

function renderVocabulary(sentence) {
  const favoriteWords = readJson(keys.favoriteWords, []);
  return sentence.vocabulary
    .map((item) => {
      const selected = favoriteWords.some((saved) => saved.word === item.word);
      return `
        <li>
          <strong>${escapeHtml(item.word)}</strong>
          <span>${escapeHtml(item.meaning)}</span>
          <button class="word-favorite ${selected ? "selected" : ""}" data-action="favorite-word" data-word="${escapeHtml(item.word)}" data-meaning="${escapeHtml(item.meaning)}" aria-label="${selected ? "取消收藏" : "收藏"} ${escapeHtml(item.word)}">${selected ? "★" : "☆"}</button>
        </li>
      `;
    })
    .join("");
}

function renderToneGuide(sentence) {
  return `
    <section class="tone-guide">
      <div class="tone-heading">
        <p class="section-label">今天的火力</p>
        <span>${escapeHtml(sentence.tone || "嘴贫")}</span>
      </div>
      <p>${escapeHtml(sentence.usageNote || "适合熟悉的朋友轻松互怼。")}</p>
    </section>
  `;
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
          ${renderLineFavorite(line.en, line.cn, `${sentence.sceneTitle} · 对话`)}
          <div class="dialogue-actions">
            <button data-action="dialogue-tts" data-text="${escapeHtml(line.en)}" data-role="${escapeHtml(line.role)}" class="line-action">▶ 播放</button>
            ${line.role === "user"
              ? '<button data-action="record" class="line-action">● 跟读录音</button>'
              : ""}
          </div>
        </li>
      `,
    )
    .join("");
}

function defaultVoice(role) {
  const voices = loadedVoices.filter((voice) => /^en[-_]/i.test(voice.lang));
  if (!voices.length) return null;
  const preferred = role === "user"
    ? ["Aria", "Samantha", "Zira", "Female", "Google US English"]
    : ["Guy", "Daniel", "David", "Mark", "Male", "Google UK English Male"];
  const match = preferred
    .map((name) => voices.find((voice) => voice.name.toLowerCase().split(/\W+/).includes(name.toLowerCase()) || voice.name === name))
    .find(Boolean);
  if (match) return match;
  return role === "partner" && voices.length > 1 ? voices[voices.length - 1] : voices[0];
}

function selectedVoice(role) {
  const key = role === "partner" ? keys.partnerVoice : keys.userVoice;
  const savedName = localStorage.getItem(key);
  const saved = loadedVoices.find((voice) => voice.name === savedName && /^en[-_]/i.test(voice.lang));
  const chosen = saved || defaultVoice(role);
  if (role === "partner" && chosen?.name === selectedVoice("user")?.name) {
    return loadedVoices.find(voice => /^en[-_]/i.test(voice.lang) && voice.name !== chosen.name) || chosen;
  }
  return chosen;
}

function renderVoiceOptions(role) {
  const selected = selectedVoice(role);
  const voices = loadedVoices.filter((voice) => /^en[-_]/i.test(voice.lang));
  return voices.map((voice) => `<option value="${escapeHtml(voice.name)}" ${selected && selected.name === voice.name ? "selected" : ""}>${escapeHtml(voice.name)} · ${escapeHtml(voice.lang)}</option>`).join("");
}

function renderVoiceControls() {
  const voices = loadedVoices.filter((voice) => /^en[-_]/i.test(voice.lang));
  if (voices.length < 2) {
    return `<p id="voice-controls" class="voice-warning">当前设备只提供 ${voices.length || 0} 个英文系统音色，无法真正切换两个人声。</p>`;
  }
  return `
    <div id="voice-controls" class="voice-controls">
      <label><span>你的音色</span><select data-action="voice-select" data-role="user">${renderVoiceOptions("user")}</select></label>
      <label><span>球友音色</span><select data-action="voice-select" data-role="partner">${renderVoiceOptions("partner")}</select></label>
    </div>
  `;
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
      const sceneName = items[0].scene.split("·")[0].trim();
      return `
        <details class="history-directory unlocked-course-directory">
          <summary><span><i>COURSE</i><strong>${escapeHtml(sceneName)}</strong></span><em>已解锁 ${items.length}/${items[0].sceneDuration}</em></summary>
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
        </details>
      `;
    })
    .join("");
}

function renderHistory() {
  const records = readJson(keys.history, []);
  const completed = records.map((record) => {
    const sentence = sentences.find((item) => item.id === record.sentenceId);
    if (!sentence || !curriculum[sentence.id]) return null;
    return { record, sentence, lesson: curriculum[sentence.id], scene: sentence.scene.split("·")[0].trim() };
  }).filter(Boolean);
  const sceneNames = [...new Set(completed.map((item) => item.scene))];
  app.innerHTML = `
    <section class="page history-page history-v2">
      <p class="eyebrow">SAYBIT · GOALS</p>
      <h1>学习历史</h1>
      <p class="muted">${completed.length ? `已完成 ${completed.length} 个沟通目标，按场景整理。` : "完成当天的随机验收后，沟通目标会记录在这里。"}</p>
      <section class="course-library"><h2>已开放课程 · 随时补学</h2><div class="history-directories unlocked-directories">${renderUnlockedScenes()}</div></section><div class="history-directories">
        ${sceneNames.length ? sceneNames.map((sceneName,index) => {
          const items = completed.filter((item) => item.scene === sceneName);
          return `<details class="history-directory" ${index===0?"open":""}><summary><span><i>SCENE</i><strong>${escapeHtml(sceneName)}</strong></span><em>${items.length} 个目标</em></summary><div class="history-goals">${items.map(({record,sentence,lesson}) => `<article><div class="goal-date"><span>${escapeHtml(record.date)}</span><em>第 ${sentence.sceneDay} 天</em></div><h2>${escapeHtml(lesson.goal)}</h2><p>${record.courseVersion === 42 ? `首次完成 ${escapeHtml(record.date)} · 最近练习 ${escapeHtml(record.lastPracticed || record.date)} · ${record.practices || 1} 次` : "旧版练习记录 · 新目标待重练"}</p><div class="goal-question"><strong>${escapeHtml(lesson.question)}</strong><span>${escapeHtml(lesson.questionCn)}</span></div><button data-action="review" data-id="${escapeHtml(sentence.id)}">重新训练</button></article>`).join("")}</div></details>`;
        }).join("") : '<p class="favorites-empty">还没有完成记录。进入今天的“开口训练”，完成最后一页即可记录目标。</p>'}
      </div>
      <p class="notice" data-notice></p>
    </section>
    <nav class="nav"><a href="#today">今天</a><a class="active" href="#history">历史</a><a href="#favorites">收藏夹</a></nav>
  `;
}

function renderFavorites() {
  const favoriteIds = readJson(keys.favorites, []);
  const savedLines = readJson(keys.favoriteSentences, []);
  const favoriteWords = readJson(keys.favoriteWords, []);
  const legacySentences = favoriteIds
    .map((id) => sentences.find((item) => item.id === id))
    .filter(Boolean);
  const favoriteSentences = [...savedLines];
  legacySentences.forEach((sentence) => {
    if (!favoriteSentences.some((item) => item.en === sentence.en)) {
      favoriteSentences.push({ en: sentence.en, cn: sentence.cn, context: sentence.sceneTitle, sentenceId: sentence.id });
    }
  });

  const sceneNameFor = (item, isWord = false) => {
    let origin = item.sentenceId
      ? sentences.find((sentence) => sentence.id === item.sentenceId)
      : null;
    if (!origin && isWord) {
      origin = sentences.find((sentence) => sentence.vocabulary.some((entry) => entry.word === item.word));
    }
    if (origin) return origin.scene.split("·")[0].trim();
    return item.scene || "其他收藏";
  };
  const sceneNames = [...new Set([
    ...favoriteSentences.map((item) => sceneNameFor(item)),
    ...favoriteWords.map((item) => sceneNameFor(item, true)),
  ])];
  const totalCount = favoriteSentences.length + favoriteWords.length;

  const renderSceneDirectory = (sceneName, index) => {
    const sceneLines = favoriteSentences.filter((item) => sceneNameFor(item) === sceneName);
    const sceneWords = favoriteWords.filter((item) => sceneNameFor(item, true) === sceneName);
    return `
      <details class="favorite-directory" ${index === 0 ? "open" : ""}>
        <summary>
          <span><i>SCENE</i><strong>${escapeHtml(sceneName)}</strong></span>
          <em>${sceneLines.length} 句 · ${sceneWords.length} 词</em>
        </summary>
        <div class="directory-content">
          <section class="favorite-section">
            <div class="section-heading"><h2>句子</h2><span>${sceneLines.length} 句</span></div>
            <div class="favorite-sentence-list">
              ${sceneLines.length ? sceneLines.map((sentence) => `
                <article class="favorite-sentence-card">
                  <div class="favorite-copy">
                    <strong>${escapeHtml(sentence.en)}</strong>
                    <span>${escapeHtml(sentence.cn)}</span>
                    <em>${escapeHtml(sentence.context || sceneName)}</em>
                  </div>
                  <div class="favorite-actions">
                    <button data-action="favorite-tts" data-text="${escapeHtml(sentence.en)}">▶ 听</button>
                    ${sentence.sentenceId ? `<button data-action="review" data-id="${escapeHtml(sentence.sentenceId)}" data-source="${escapeHtml(sentence.source || "")}" data-personal-id="${escapeHtml(sentence.personalAnswerId || "")}" data-en="${escapeHtml(sentence.en)}" data-step="${sentence.source === "personal-answer" || /(?:能回答|说自然|有个性|继续回答)/.test(sentence.context || "") ? 1 : /对话/.test(sentence.context || "") ? 2 : 0}">回到原课</button>` : ""}
                     <button data-action="remove-favorite-line" data-favorite-id="${escapeHtml(sentence.favoriteId || "")}" data-en="${escapeHtml(sentence.en)}" data-id="${escapeHtml(sentence.sentenceId || "")}">取消收藏</button>
                  </div>
                </article>
              `).join("") : '<p class="favorites-empty compact">这个场景还没有收藏句子。</p>'}
            </div>
          </section>
          <section class="favorite-section">
            <div class="section-heading"><h2>单词</h2><span>${sceneWords.length} 个</span></div>
            <div class="favorite-word-list">
              ${sceneWords.length ? sceneWords.map((item) => `
                <article class="favorite-word-card">
                  <button class="word-sound" data-action="favorite-tts" data-text="${escapeHtml(item.word)}" aria-label="播放 ${escapeHtml(item.word)}">▶</button>
                  <div><strong>${escapeHtml(item.word)}</strong><span>${escapeHtml(item.meaning)}</span></div>
                  <button class="word-remove" data-action="remove-favorite-word" data-word="${escapeHtml(item.word)}">移除</button>
                </article>
              `).join("") : '<p class="favorites-empty compact">这个场景还没有收藏单词。</p>'}
            </div>
          </section>
        </div>
      </details>
    `;
  };

  app.innerHTML = `
    <section class="page favorites-page">
      <p class="eyebrow">SAYBIT · MY LINES</p>
      <h1>收藏夹</h1>
      <p class="muted">${totalCount ? `共收藏 ${totalCount} 项，已按使用场景整理。` : "收藏句子和单词后，会自动整理到对应场景。"}</p>
      <div class="favorite-directories">
        ${sceneNames.length ? sceneNames.map(renderSceneDirectory).join("") : '<p class="favorites-empty">还没有收藏内容。学习时点击例句或单词旁的 ☆，这里会自动生成场景目录。</p>'}
      </div>
      <p class="privacy-note">收藏只保存在当前设备，不上传云端。</p>
      <p class="notice" data-notice></p>
    </section>
    <nav class="nav">
      <a href="#today">今天</a>
      <a href="#history">历史</a>
      <a class="active" href="#favorites">收藏夹</a>
    </nav>
  `;
}

function renderStudyTabs() {
  return `<nav class="study-tabs">${[["learn","开口训练"],["fun","嘴强加餐"],["words","场景词库"]].map(([id,label]) => `<button class="${activeStudyTab === id ? "active" : ""}" data-action="study-tab" data-tab="${id}">${label}</button>`).join("")}</nav>`;
}

function renderScenePicker() {
  const scenes = [...new Map(sentences.map((item) => [item.sceneId, item])).entries()];
  return `<div class="scene-picker" aria-label="选择课程场景">${scenes.map(([sceneId, item]) => `<button class="${sceneId === selectedSceneId ? "active" : ""}" data-action="scene-select" data-scene-id="${escapeHtml(sceneId)}"><strong>${escapeHtml(item.scene.split("·")[0].trim())}</strong><span>7天</span></button>`).join("")}</div>`;
}

function renderAnswerCard(answer, sentence) {
  const voiceStyle = answer.label === "有个性" ? "playful" : answer.label === "能回答" ? "clear" : "natural";
  return `<article class="answer-card"><span>${escapeHtml(answer.label)}</span><div><strong>${escapeHtml(answer.en)}</strong><p>${escapeHtml(answer.cn)}</p></div><div class="example-actions"><button data-action="favorite-tts" data-text="${escapeHtml(answer.en)}" aria-label="播放例句">▶</button>${window.SaybitPersonalVoice?.renderButton(answer.en, voiceStyle) || ""}${renderLineFavorite(answer.en, answer.cn, `${sentence.sceneTitle} · ${answer.label}`)}</div></article>`;
}

function renderLearnPage(sentence, lesson) {
  const step = learningSteps.get(sentence.id) || 0;
  if (!assessments.has(sentence.id)) assessments.set(sentence.id, shuffleQuestions(lesson.test).slice(0,3));
  const pages = [
    `<section class="lesson-page"><p class="section-label">先听懂问题</p><div class="playable-question"><h2>${escapeHtml(lesson.question)}</h2><button data-action="favorite-tts" data-text="${escapeHtml(lesson.question)}" aria-label="播放主问题">▶</button></div><p class="meaning">${escapeHtml(lesson.questionCn)}</p><div class="question-variants"><span>你还可能听到</span>${lesson.variants.map((item) => `<div><p><strong>“${escapeHtml(item)}”</strong><small>${escapeHtml(questionCn(item))}</small></p><button data-action="favorite-tts" data-text="${escapeHtml(item)}" aria-label="播放问题">▶</button></div>`).join("")}</div></section>`,
    `<section class="lesson-page"><p class="section-label">主问题三档回答 · 其他问题怎么答</p>${window.SaybitPersonalVoice?.renderSetup() || ""}<div class="answer-list">${lesson.answers.map((item) => renderAnswerCard(item, sentence)).join("")}${window.SaybitPersonalAnswers?.render(lesson.question, lesson.questionCn) || ""}</div></section>`,
    `<section class="lesson-page"><div class="context-heading"><div><p class="section-label">放进真实对话</p><h2>听完，再扮演“你”</h2></div><button data-action="dialogue-all">▶ 播放整段</button></div><ul class="lesson-dialogue">${renderDialogue(sentence)}</ul>${renderVoiceControls()}</section>`,
    `<section class="lesson-page"><p class="section-label">把答案变成自己的</p><h2>替换练习</h2><p class="transfer-task">${escapeHtml(lesson.transfer)}</p><button class="record-practice" data-action="record">● 用自己的答案说一次</button><p class="note">不用和示例完全一样，能快速表达清楚才算掌握。</p></section>`,
    `<section class="lesson-page"><p class="section-label">随机开口自测</p><h2>不看答案，逐题开口</h2><button data-action="retry-test">重新抽题</button><div class="test-questions">${assessments.get(sentence.id).map((item,index) => `<article><span>0${index+1}</span><div><strong>${escapeHtml(item)}</strong><small>${escapeHtml(questionCn(item))}</small></div><button data-action="favorite-tts" data-text="${escapeHtml(item)}">▶ 听题</button></article>`).join("")}</div><p class="pass-rule">自我检查：能否独立回答并补充信息？完成仅代表练习记录，不是系统判定掌握。</p></section>`,
  ];
  const completed = readJson(keys.history, []).some((item) => item.sentenceId === sentence.id && item.courseVersion === 42);
  return `<div class="lesson-shell"><div class="lesson-progress"><span>今日目标：${escapeHtml(lesson.goal)}</span><strong>${step+1}/${pages.length}</strong></div>${pages[step]}<div class="page-controls"><button data-action="lesson-prev" ${step===0?"disabled":""}>上一步</button><button data-action="${step===pages.length-1?"complete":"lesson-next"}" class="${completed?"completed":""}">${step===pages.length-1?(completed?"目标已完成 ✓":"完成今日目标"):"下一步"}</button></div></div>`;
}

function shuffleQuestions(items) {
  const result = [...new Set(items)];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function renderFunPage(sentence, lesson) {
  return `<section class="fun-page"><div class="page-intro"><p class="section-label">可选趣味内容</p><h2>今天多带走4句</h2><p>两句轻松吐槽，两句自信开麦，不影响学习进度。</p></div><div class="fun-grid">${lesson.humor.map((item) => `<article class="fun-card ${item.type==="自信开麦"?"brag":"tease"}"><span>${escapeHtml(item.type)}</span><strong>${escapeHtml(item.en)}</strong><p>${escapeHtml(item.cn)}</p><div><button data-action="favorite-tts" data-text="${escapeHtml(item.en)}">▶ 听</button>${renderLineFavorite(item.en,item.cn,`${sentence.sceneTitle} · ${item.type}`)}</div></article>`).join("")}</div><p class="context-tip">轻松吐槽只适合熟人；双方都觉得好笑，才是好梗。</p></section>`;
}

function renderWordsPage(sentence) {
  const savedWords = readJson(keys.favoriteWords, []);
  return `<section class="words-page"><div class="page-intro"><p class="section-label">今日场景词汇</p><h2>记搭配，不背孤立单词</h2><p>今天积累 ${sentence.vocabulary.length} 个词，先会听懂，再放进句子。</p></div><div class="word-study-list">${sentence.vocabulary.map((item,index) => { const selected=savedWords.some((saved)=>saved.word===item.word); return `<article><span>0${index+1}</span><div><strong>${escapeHtml(item.word)}</strong><p>${escapeHtml(item.meaning)}</p></div><button data-action="favorite-tts" data-text="${escapeHtml(item.word)}">▶</button><button class="line-favorite ${selected?"selected":""}" data-action="favorite-word" data-word="${escapeHtml(item.word)}" data-meaning="${escapeHtml(item.meaning)}" aria-label="${selected?"取消收藏":"收藏"} ${escapeHtml(item.word)}">${selected?"★":"☆"}</button></article>`; }).join("")}</div><section class="collocation-box"><p class="section-label">今天的常用搭配</p>${sentence.phrase.map((item) => `<button data-action="favorite-tts" data-text="${escapeHtml(item)}">${escapeHtml(item)} <small>▶</small></button>`).join("")}</section></section>`;
}

function renderToday() {
  const sentence = activeSentence();
  const lesson = curriculum[sentence.id] || curriculum["badminton-01"];
  app.innerHTML = `<section class="page today-v2"><header><div><p class="eyebrow">SAYBIT · SCENE TRAINING</p><p class="muted">${escapeHtml(sentence.scene)} · 第 ${sentence.sceneDay}/7 天</p></div><span class="header-tag">${escapeHtml(sentence.tone||"嘴贫")}</span></header>${renderScenePicker()}${renderStudyTabs()}<article class="study-card">${activeStudyTab==="learn"?renderLearnPage(sentence,lesson):activeStudyTab==="fun"?renderFunPage(sentence,lesson):renderWordsPage(sentence)}<p class="notice" data-notice></p></article></section><nav class="nav"><a class="active" href="#today">今天</a><a href="#history">历史</a><a href="#favorites">收藏夹</a></nav>`;
}

function render() {
  if (!sentences.length) return;
  stopMedia();
  localStorage.setItem("saybit-learning-steps", JSON.stringify([...learningSteps]));
  if (location.hash === "#history") {
    renderHistory();
  } else if (location.hash === "#favorites") {
    renderFavorites();
  } else {
    renderToday();
  }
  document.querySelectorAll("details").forEach(el => {
    const key = location.hash + el.querySelector("summary strong")?.textContent;
    if (directoryStates.has(key)) el.open = directoryStates.get(key);
    el.addEventListener("toggle", () => directoryStates.set(key, el.open));
  });
  if (pendingReviewTarget && location.hash !== "#history" && location.hash !== "#favorites") {
    const target = pendingReviewTarget;
    pendingReviewTarget = null;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      let element = target.personalId
        ? document.querySelector(`[data-personal-id="${CSS.escape(target.personalId)}"]`)
        : [...document.querySelectorAll(".answer-card, .lesson-dialogue li, .hero-card")]
          .find((item) => item.querySelector("strong")?.textContent.trim() === target.en);
      if (!element) element = document.querySelector(".answer-list, .lesson-page");
      element?.closest(".personal-answer-group")?.classList.add("show-all");
      element?.classList.add("review-focus");
      element?.scrollIntoView({ behavior: "smooth", block: "center" });
    }));
  }
  if (location.hash !== "#history" && location.hash !== "#favorites") {
    const card = document.querySelector(".study-card");
    card.insertAdjacentHTML("afterbegin", `<div class="practice-tools"><button data-action="today-return">返回今日${dayNumber() >= sentences.length ? " · 复习轮次" : ""}</button><label>慢速 <input type="checkbox" data-action="slow" ${localStorage.getItem(keys.slow)==="true"?"checked":""}></label></div>`);
    if (recordingUrl && recordingOwner === activeSentence().id) card.insertAdjacentHTML("beforeend", '<button data-action="replay">▶ 回放本课录音</button>');
  }
}

function stopMedia() {
  recordingGeneration++;
  if (recorder?.state === "recording") recorder.stop();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  window.SaybitPersonalVoice?.stop();
}

async function toggleRecording(button) {
  if (recorder && recorder.state === "recording") {
    recorder.stop();
    return;
  }

  if (recordingPending) return;
  const generation = recordingGeneration;
  const owner = activeSentence().id;
  recordingPending = true;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (generation !== recordingGeneration) { stream.getTracks().forEach(track => track.stop()); return; }
    const chunks = [];
    const currentRecorder = new MediaRecorder(stream);
    recorder = currentRecorder;
    recorder.addEventListener("dataavailable", (event) => {
      if (event.data.size) chunks.push(event.data);
    });
    recorder.addEventListener("stop", () => {
      stream.getTracks().forEach((trackItem) => trackItem.stop());
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      recordingUrl = URL.createObjectURL(
        new Blob(chunks, { type: currentRecorder.mimeType || "audio/webm" }),
      );
      recordingOwner = owner;
      button.textContent = "● 录音";
      const oldReplay = document.querySelector('[data-action="replay"]');
      if (oldReplay) oldReplay.remove();
      const replay = document.createElement("button");
      replay.dataset.action = "replay";
      replay.className = "control-button";
      replay.textContent = "↻ 回放";
      button.after(replay);
      setNotice("录音已保存在本次会话内存中。");
      if (!button.isConnected && recordingOwner === activeSentence().id) {
        document.querySelector(".study-card")?.insertAdjacentHTML("beforeend", '<button data-action="replay">▶ 回放本课录音</button>');
      }
    });
    recorder.start();
    button.textContent = "■ 停止录音";
    setNotice("正在录音，再次点击停止。");
  } catch (error) {
    stream?.getTracks().forEach(track => track.stop());
    setNotice(
      error && error.name === "NotAllowedError"
        ? "麦克风权限被拒绝，请在浏览器设置中允许后重试。"
        : "无法访问麦克风，请检查设备权限。",
    );
  } finally { recordingPending = false; }
}

function englishVoices() {
  return loadedVoices.filter((voice) => /^en[-_]/i.test(voice.lang));
}

function voiceForRole(role) {
  return selectedVoice(role);
}

function loadSpeechVoices() {
  if (!("speechSynthesis" in window)) return Promise.resolve();
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) {
    loadedVoices = voices;
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const finish = () => {
      loadedVoices = window.speechSynthesis.getVoices();
      // Keep the global voiceschanged listener for voices arriving later.
      resolve();
    };
    window.speechSynthesis.addEventListener("voiceschanged", finish, { once: true });
    setTimeout(finish, 1000);
  });
}

function speakText(text, role = "user") {
  if (!("speechSynthesis" in window)) {
    setNotice("当前浏览器不支持语音朗读。");
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  const selectedVoice = voiceForRole(role);
  if (selectedVoice) utterance.voice = selectedVoice;
  const slowRate = localStorage.getItem(keys.slow) === "true" ? 0.6 : 1;
  utterance.rate = role === "partner" ? slowRate * 0.96 : slowRate;
  utterance.pitch = role === "partner" ? 0.88 : 1.08;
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
  sentence.dialogue.forEach((line) => speakText(line.en, line.role));
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "retry-test") { assessments.delete(activeSentence().id); render(); return; }

  if (action === "study-tab") {
    activeStudyTab = button.dataset.tab || "learn";
    render();
  }

  if (action === "scene-select") {
    selectedSceneId = button.dataset.sceneId || "badminton-banter";
    localStorage.setItem(keys.selectedScene, selectedSceneId);
    reviewSentenceId = null;
    activeStudyTab = "learn";
    render();
    return;
  }

  if (action === "lesson-prev" || action === "lesson-next") {
    const sentence = activeSentence();
    const current = learningSteps.get(sentence.id) || 0;
    learningSteps.set(sentence.id, Math.max(0, Math.min(4, current + (action === "lesson-next" ? 1 : -1))));
    render();
  }

  if (action === "tts") {
    track("tts_play");
    speakActiveSentence();
  }

  if (action === "dialogue-tts") {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    speakText(button.dataset.text || "", button.dataset.role || "partner");
  }

  if (action === "dialogue-all") {
    speakDialogue();
  }

  if (action === "favorite-tts") {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    speakText(button.dataset.text || "");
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
    const sentenceId = activeSentence().id;
    const details = document.querySelector("[data-details]");
    details.hidden = !details.hidden;
    if (details.hidden) {
      expandedSentenceIds.delete(sentenceId);
    } else {
      expandedSentenceIds.add(sentenceId);
    }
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
    const completedSentence = activeSentence();
    localStorage.setItem(keys.dailyComplete, day);
    const previous = history.find(record => record.sentenceId === completedSentence.id && record.courseVersion === 42);
    if (previous) { if (previous.lastPracticed !== day) previous.practices = (previous.practices || 1) + 1; previous.lastPracticed = day; localStorage.setItem(keys.history, JSON.stringify(history)); }
    if (!previous) {
      history.push({ courseVersion: 42, practices: 1, lastPracticed: day, sentenceId: completedSentence.id, date: day, goal: curriculum[completedSentence.id]?.goal || completedSentence.sceneTitle });
      localStorage.setItem(keys.history, JSON.stringify(history));
    }
    render();
  }

  if (action === "favorite") {
    track("favorite_click");
    const favoriteIds = readJson(keys.favorites, []);
    const sentenceId = activeSentence().id;
    const wasFavorite = favoriteIds.includes(sentenceId);
    const nextIds = wasFavorite
      ? favoriteIds.filter((id) => id !== sentenceId)
      : [...favoriteIds, sentenceId];
    localStorage.setItem(keys.favorites, JSON.stringify(nextIds));
    button.classList.toggle("selected", !wasFavorite);
    button.textContent = wasFavorite ? "☆" : "★";
    button.setAttribute("aria-label", wasFavorite ? "收藏当前句子" : "取消收藏当前句子");
    setNotice(wasFavorite ? "已取消收藏这句话。" : "已收藏这句话，可在收藏夹中复习。");
  }

  if (action === "favorite-word") {
    track("favorite_word_click");
    const word = button.dataset.word || "";
    const meaning = button.dataset.meaning || "";
    const favoriteWords = readJson(keys.favoriteWords, []);
    const exists = favoriteWords.some((item) => item.word === word);
    const nextWords = exists
      ? favoriteWords.filter((item) => item.word !== word)
      : [...favoriteWords, { word, meaning, sentenceId: activeSentence().id, scene: activeSentence().scene.split("·")[0].trim() }];
    localStorage.setItem(keys.favoriteWords, JSON.stringify(nextWords));
    button.classList.toggle("selected", !exists);
    button.textContent = exists ? "☆" : "★";
    button.setAttribute("aria-label", `${exists ? "收藏" : "取消收藏"} ${word}`);
    setNotice(exists ? `已取消收藏 ${word}。` : `已收藏 ${word}，更多用法保持展开。`);
  }

  if (action === "favorite-line") {
    track("favorite_line_click");
    const en = button.dataset.en || "";
    const cn = button.dataset.cn || "";
    const context = button.dataset.context || "例句";
    const favoriteId = button.dataset.favoriteId || lineFavoriteId(en, context);
    const favoriteSentences = readJson(keys.favoriteSentences, []);
    const exists = favoriteSentences.some((item) => item.favoriteId === favoriteId);
    const nextSentences = exists
      ? favoriteSentences.filter((item) => item.favoriteId !== favoriteId)
      : [...favoriteSentences, { favoriteId, en, cn, context, sentenceId: activeSentence().id }];
    localStorage.setItem(keys.favoriteSentences, JSON.stringify(nextSentences));
    document.querySelectorAll('[data-action="favorite-line"]').forEach((item) => {
      if (item.dataset.favoriteId !== favoriteId) return;
      item.classList.toggle("selected", !exists);
      item.textContent = exists ? "☆" : "★";
      item.setAttribute("aria-label", `${exists ? "收藏" : "取消收藏"}：${en}`);
    });
    setNotice(exists ? "已取消收藏这句。" : "已收藏这句，可在收藏夹中复习。");
  }

  if (action === "remove-favorite-sentence") {
    const favoriteIds = readJson(keys.favorites, []);
    localStorage.setItem(keys.favorites, JSON.stringify(favoriteIds.filter((id) => id !== button.dataset.id)));
    render();
  }

  if (action === "remove-favorite-line") {
    const favoriteSentences = readJson(keys.favoriteSentences, []);
    const favoriteId = button.dataset.favoriteId;
    localStorage.setItem(keys.favoriteSentences, JSON.stringify(favoriteSentences.filter((item) => favoriteId ? item.favoriteId !== favoriteId : item.en !== button.dataset.en)));
    if (button.dataset.id && sentences.find(s => s.id === button.dataset.id)?.en === button.dataset.en) {
      const favoriteIds = readJson(keys.favorites, []);
      localStorage.setItem(keys.favorites, JSON.stringify(favoriteIds.filter((id) => id !== button.dataset.id)));
    }
    render();
  }

  if (action === "remove-favorite-word") {
    const favoriteWords = readJson(keys.favoriteWords, []);
    localStorage.setItem(keys.favoriteWords, JSON.stringify(favoriteWords.filter((item) => item.word !== button.dataset.word)));
    render();
  }

  if (action === "review") {
    reviewSentenceId = button.dataset.id;
    assessments.delete(reviewSentenceId);
    activeStudyTab = "learn";
    learningSteps.set(reviewSentenceId, Number(button.dataset.step || 0));
    pendingReviewTarget = { personalId: button.dataset.personalId || "", en: button.dataset.en || "" };
    if (location.hash === "#today") {
      render();
    } else {
      location.hash = "#today";
    }
  }

  if (action === "today-return") {
    reviewSentenceId = null;
    activeStudyTab = "learn";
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
  if (event.target.matches('[data-action="voice-select"]')) {
    const role = event.target.dataset.role;
    const key = role === "partner" ? keys.partnerVoice : keys.userVoice;
    localStorage.setItem(key, event.target.value);
    const otherRole = role === "partner" ? "user" : "partner";
    const otherKey = otherRole === "partner" ? keys.partnerVoice : keys.userVoice;
    const otherSelect = document.querySelector(`[data-action="voice-select"][data-role="${otherRole}"]`);
    if (otherSelect && otherSelect.value === event.target.value) {
      const alternative = englishVoices().find((voice) => voice.name !== event.target.value);
      if (alternative) {
        localStorage.setItem(otherKey, alternative.name);
        otherSelect.value = alternative.name;
      }
    }
    setNotice(`${role === "partner" ? "球友" : "你"}的音色已切换。播放整段即可试听。`);
  }
});

window.addEventListener("hashchange", render);
window.addEventListener("pagehide", stopMedia);
document.addEventListener("click", event => {
  if (event.target.closest('a[href="#today"]')) { reviewSentenceId = null; activeStudyTab = "learn"; render(); }
});
if ("speechSynthesis" in window) window.speechSynthesis.addEventListener("voiceschanged", () => {
  loadedVoices = window.speechSynthesis.getVoices();
  const controls = document.querySelector("#voice-controls"); if (controls) controls.outerHTML = renderVoiceControls();
});

async function start() {
  try {
    await loadSpeechVoices();
    const response = await fetch("./sentences.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`sentences.json HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("sentences.json 没有可用句子");
    }
    sentences = data;
    installExtraCourses();
    if (!sentences.some((item) => item.sceneId === selectedSceneId)) selectedSceneId = "badminton-banter";
    alignCourses();
    migrateFavorites();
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

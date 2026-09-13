const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const storage = new Map();
const listeners = {};
const root = { innerHTML: '', insertAdjacentHTML() {} };
const context = {
  console, URLSearchParams, Intl, Date, Map, Set, JSON, Math, Promise, setTimeout,
  localStorage: { getItem: k => storage.get(k) || null, setItem: (k,v) => storage.set(k,v) },
  location: { hash: '#today', search: '' }, navigator: {},
  document: { querySelector: () => root, querySelectorAll: () => [], addEventListener(n,f) { (listeners[n] ||= []).push(f); } },
  window: { addEventListener() {} }
};
vm.createContext(context);
const run = source => vm.runInContext(source, context);
run(fs.readFileSync('app/course-alignment.js','utf8'));
run(fs.readFileSync('app/main.js','utf8').replace(/start\(\);\s*$/, ''));
context.data = JSON.parse(fs.readFileSync('app/sentences.json','utf8'));
run('sentences=data;alignCourses();dayNumber=()=>3;');
assert.equal(run('Object.values(curriculum).flatMap(l=>l.test).every(q=>questionTranslations[q])'), true);
assert.equal(run('sentences.every(s=>s.dialogue.length===6 && s.vocabulary.length>=5)'),true);
assert.equal(run('Object.values(curriculum).every(l=>l.humor.length===4)'),true);
assert.match(run('renderDialogue(sentences[0])'), /dialogue-actions[\s\S]*▶ 播放[\s\S]*● 跟读录音/);
run("loadedVoices=[{name:'English Female',lang:'en-US'},{name:'Other English',lang:'en-GB'}]");
assert.notEqual(run("selectedVoice('user').name"),run("selectedVoice('partner').name"));
storage.set('favoriteIds','["badminton-01"]');
run('migrateFavorites()');
assert.equal(run("readJson(keys.favoriteSentences,[]).some(item=>item.favoriteId.startsWith('line:badminton-01:'))"),true);
run('migrateFavorites()');
assert.equal(JSON.parse(storage.get('saybit-favorite-sentences')).length,1);
storage.set('historyRecords','{}');
run('renderHistory()');
assert.match(root.innerHTML,/badminton-01/);
run("reviewSentenceId='badminton-01'");
listeners.click.at(-1)({target:{closest:()=>({})}});
assert.equal(run('activeSentence().id'),'badminton-04');
run("learningSteps.set(activeSentence().id,3);render()");
assert.equal(JSON.parse(storage.get('saybit-learning-steps'))[0][1],3);
const shuffled = new Set(Array.from({length:30},()=>run("shuffleQuestions(['a','b','c']).join('')")));
assert.ok(shuffled.size>1);
run("recorder={state:'recording',stop(){this.state='inactive'}};render()");
assert.equal(run('recorder.state'),'inactive');
run('recorder=null;');
listeners.click[0]({target:{closest:()=>({dataset:{action:'complete'}})}});
listeners.click[0]({target:{closest:()=>({dataset:{action:'complete'}})}});
const history = JSON.parse(storage.get('historyRecords'));
assert.equal(history.length,1);
assert.equal(history[0].courseVersion,42);
assert.equal(history[0].sentenceId,'badminton-04');
console.log('PASS: aligned courses, translations, dialogue action row, voice separation, migration, malformed storage, navigation, persisted steps, shuffle, recording stop, completion deduplication');

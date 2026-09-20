const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("app/index.html", "utf8");
const main = fs.readFileSync("app/main.js", "utf8");
const script = fs.readFileSync("app/personal-answers.js", "utf8");
const style = fs.readFileSync("app/personal-answers.css", "utf8");

assert.match(html, /main\.js\?v=50/);
assert.match(html, /personal-answers\.js\?v=50/);
assert.match(main, /SaybitPersonalAnswers\?\.render/);
assert.doesNotMatch(script, /MutationObserver/);
assert.doesNotMatch(script, /\.question-variants > div/);
assert.doesNotMatch(script, /\.test-questions article/);
assert.match(script, /我的表达/);
assert.match(script, /answers\.push/);
assert.match(script, /data-personal-action="delete"/);
assert.match(script, /查看更早的/);
assert.match(script, /\/api\/translate-answer/);
assert.match(script, /Capacitor\?\.isNativePlatform/);
assert.match(script, /https:\/\/one-sentence-english\.pages\.dev/);
assert.match(script, /rewrite-playful/);
assert.match(script, /模型有点忙/);
assert.doesNotMatch(script, /demoTranslation/);
assert.match(style, /personal-answer-card/);
new Function(script);

console.log("PASS: personal answer is appended only to the existing answer list");

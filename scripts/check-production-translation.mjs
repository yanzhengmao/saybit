import assert from "node:assert/strict";

const baseUrl = (process.env.SAYBIT_PRODUCTION_URL || "https://one-sentence-english.pages.dev").replace(/\/$/, "");
const [htmlResponse, serviceWorkerResponse, coursePacksResponse, retiredTodayResponse, retiredImageResponse] = await Promise.all([
  fetch(`${baseUrl}/`, { cache: "no-store" }),
  fetch(`${baseUrl}/service-worker.js`, { cache: "no-store" }),
  fetch(`${baseUrl}/extra-courses.js`, { cache: "no-store" }),
  fetch(`${baseUrl}/api/today`, { cache: "no-store" }),
  fetch(`${baseUrl}/api/image?id=1`, { cache: "no-store" }),
]);
assert.equal(htmlResponse.status, 200);
assert.equal(serviceWorkerResponse.status, 200);
assert.equal(coursePacksResponse.status, 200);
const html = await htmlResponse.text();
const serviceWorker = await serviceWorkerResponse.text();
assert.match(html, /main\.js\?v=55/);
assert.match(html, /extra-courses\.js\?v=54/);
assert.match(serviceWorker, /saybit-static-v55/);
const coursePacks = await coursePacksResponse.text();
assert.match(coursePacks, /id: "supermarket"/);
assert.match(coursePacks, /id: "interview"/);
assert.match(coursePacks, /id: "swimming"/);
assert.equal(retiredTodayResponse.status, 410);
assert.equal(retiredImageResponse.status, 410);

const startedAt = Date.now();
const response = await fetch(`${baseUrl}/api/translate-answer`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Saybit-Client": `health-${Date.now()}`,
  },
  body: JSON.stringify({
    answerCn: "不了，我太累了。",
    questionEn: "Do you want one more game?",
    questionCn: "还要再打一局吗？",
    scene: "羽毛球场",
    tone: "natural",
  }),
});

const data = await response.json().catch(() => ({}));
assert.equal(response.status, 200, `production returned ${response.status}: ${JSON.stringify(data)}`);
assert.equal(typeof data.english, "string");
assert.ok(data.english.length > 0 && data.english.length <= 240);
assert.doesNotMatch(data.english, /[\u3400-\u9fff]/u);
assert.doesNotMatch(data.english, /(?:the user|the learner|which translates|translation is)/i);
assert.doesNotMatch(data.english, /^(?:assistant|translation|english|answer|final answer)\s*:/i);
assert.doesNotMatch(data.english, /\b(?:I['’](?:m|ve|ll|d)|(?:you|we|they)['’](?:re|ve|ll|d)|(?:he|she|it)['’](?:s|ll|d))\s*[.!?]?$/i);
assert.doesNotMatch(data.english, /\b(?:a|an|the|to|with|from|of|and|but|or|because|if|when|my|your|our|their)\s*[.!?]?$/i);
assert.ok(data.english.split(/\s+/).length <= 40);

console.log(`PASS: v55 HTML, course packs, and production translation (${data.model}, ${Date.now() - startedAt} ms): ${data.english}`);

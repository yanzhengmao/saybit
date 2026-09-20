const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("app/extra-courses.js", "utf8");
const context = { window: {} };
vm.runInNewContext(source, context);
const packs = context.window.extraCoursePacks;

assert.deepEqual(Array.from(packs, (pack) => pack.id), ["supermarket", "interview", "swimming"]);
assert.equal(packs.every((pack) => pack.days.length === 7), true);
for (const pack of packs) {
  assert.equal(typeof pack.name, "string");
  assert.equal(typeof pack.partner, "string");
  for (const day of pack.days) {
    assert.equal(day.length, 9);
    assert.equal(day[3].length, 2);
    assert.equal(day[4].length, 3);
    assert.equal(day[5].length, 3);
    assert.equal(day[7].length >= 5, true);
    assert.equal(day[8].length, 4);
  }
}

const html = fs.readFileSync("app/index.html", "utf8");
const main = fs.readFileSync("app/main.js", "utf8");
const worker = fs.readFileSync("app/service-worker.js", "utf8");
assert.match(html, /extra-courses\.js\?v=54/);
assert.match(main, /installExtraCourses\(\)/);
assert.match(main, /data-action="scene-select"/);
assert.match(worker, /extra-courses\.js\?v=54/);
assert.match(worker, /saybit-static-v55/);

console.log("PASS: supermarket, interview, and swimming each provide a valid 7-day course pack");

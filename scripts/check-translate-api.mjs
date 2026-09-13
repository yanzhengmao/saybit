import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/translate-answer.js";

function request(body) {
  return new Request("https://saybit.test/api/translate-answer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const validBody = {
  scene: "羽毛球场 · 好友互怼",
  goal: "完成随机球场交流并继续对话",
  questionEn: "Do you want one more game?",
  questionCn: "还要再打一局吗？",
  answerCn: "不了，我太累了。",
  vocabulary: ["one more game", "rematch"],
};

let captured;
const successModels = [];
const success = await onRequestPost({
  request: request(validBody),
  env: {
    AI: {
      async run(model, options) {
        successModels.push(model);
        if (model === "@cf/meta/m2m100-1.2b") {
          assert.deepEqual(options, {
            text: validBody.answerCn,
            source_lang: "chinese",
            target_lang: "english",
          });
          return { translated_text: "No, I'm too tired." };
        }
        captured = { model, options };
        return { choices: [{ text: `"Not this time—I'm too tired."` }] };
      },
    },
  },
});
assert.equal(success.status, 200);
assert.deepEqual(await success.json(), {
  english: "Not this time—I'm too tired.",
  chinese: "不了，我太累了。",
  model: "@cf/aisingapore/gemma-sea-lion-v4-27b-it",
  tone: "natural",
  fallback: false,
});
assert.deepEqual(successModels, ["@cf/meta/m2m100-1.2b", "@cf/aisingapore/gemma-sea-lion-v4-27b-it"]);
assert.equal(captured.model, "@cf/aisingapore/gemma-sea-lion-v4-27b-it");
assert.equal(typeof captured.options.prompt, "string");
assert.match(captured.options.prompt, /Preserve every meaning-bearing clause/);
assert.match(captured.options.prompt, /Do you want one more game/);
assert.match(captured.options.prompt, /不了，我太累了/);
assert.match(captured.options.prompt, /contains 2 meaning unit/);
assert.match(captured.options.prompt, /literalTranslationEnglish/);
assert.equal(captured.options.response_format, undefined);

const attemptedModels = [];
const fallback = await onRequestPost({
  request: request(validBody),
  env: {
    AI: {
      async run(model) {
        attemptedModels.push(model);
        return model === "@cf/meta/m2m100-1.2b"
          ? { translated_text: "No, thanks. I'm too tired." }
          : { response: { translation: "I" } };
      },
    },
  },
});
assert.equal(fallback.status, 200);
assert.deepEqual(attemptedModels, ["@cf/meta/m2m100-1.2b", "@cf/aisingapore/gemma-sea-lion-v4-27b-it"]);
assert.deepEqual(await fallback.json(), {
  english: "No, thanks. I'm too tired.",
  chinese: "不了，我太累了。",
  model: "@cf/meta/m2m100-1.2b",
  tone: "natural",
  fallback: true,
});

const rejectedFragments = [
  "I",
  "No, thanks. I'm",
  "I only play this way with",
  "You're the one who's tired",
];
for (const fragment of rejectedFragments) {
  let attempts = 0;
  const response = await onRequestPost({
    request: request({ ...validBody, answerCn: "你才累了，我还能打。" }),
    env: {
      AI: {
        async run() {
          attempts += 1;
          return attempts === 1
            ? { translated_text: "You're the tired one, but I can keep playing." }
            : { response: { translation: fragment } };
        },
      },
    },
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).fallback, true, `expected incomplete polish to use literal translation: ${fragment}`);
}

let truncationAttempts = 0;
const truncated = await onRequestPost({
  request: request(validBody),
  env: {
    AI: {
      async run() {
        truncationAttempts += 1;
        return truncationAttempts === 1
          ? { translated_text: "No, thanks. I'm too tired." }
          : { choices: [{ finish_reason: "length", text: "No, thanks. I'm too tired." }] };
      },
    },
  },
});
assert.equal(truncated.status, 200);
assert.equal(truncationAttempts, 2);
assert.equal((await truncated.json()).fallback, true);

const invalidLiteral = await onRequestPost({
  request: request(validBody),
  env: { AI: { async run() { return { translated_text: "I" }; } } },
});
assert.equal(invalidLiteral.status, 502);

const invalid = await onRequestPost({ request: request({ ...validBody, answerCn: "" }), env: { AI: {} } });
assert.equal(invalid.status, 400);

const tooLong = await onRequestPost({
  request: request({ ...validBody, answerCn: "很".repeat(121) }),
  env: { AI: {} },
});
assert.equal(tooLong.status, 400);
assert.equal((await tooLong.json()).error.code, "ANSWER_TOO_LONG");

const missingBinding = await onRequestPost({ request: request(validBody), env: {} });
assert.equal(missingBinding.status, 503);

const limited = await onRequestPost({
  request: request(validBody),
  env: { AI: {}, TRANSLATE_RATE_LIMIT: { async get() { return "10"; }, async put() {} } },
});
assert.equal(limited.status, 429);
assert.equal(limited.headers.get("Retry-After"), "60");

console.log("PASS: contextual translation completeness and fallback handling");

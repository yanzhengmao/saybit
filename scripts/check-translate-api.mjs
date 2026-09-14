import assert from "node:assert/strict";
import { onRequestOptions, onRequestPost } from "../functions/api/translate-answer.js";

let requestSequence = 1;
function request(body, headers = {}) {
  return new Request("https://saybit.test/api/translate-answer", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "CF-Connecting-IP": `192.0.2.${requestSequence++}`,
      ...headers,
    },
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

let semanticAttempts = 0;
const semanticLoss = await onRequestPost({
  request: request({ ...validBody, answerCn: "你才累了，我还能打。" }),
  env: {
    AI: {
      async run() {
        semanticAttempts += 1;
        return semanticAttempts === 1
          ? { translated_text: "You are the tired one, but I can keep playing." }
          : { response: "You are the tired one, honestly." };
      },
    },
  },
});
assert.equal(semanticLoss.status, 200);
assert.deepEqual(await semanticLoss.json(), {
  english: "You are the tired one, but I can keep playing.",
  chinese: "你才累了，我还能打。",
  model: "@cf/meta/m2m100-1.2b",
  tone: "natural",
  fallback: true,
});

let threeSentenceAttempts = 0;
const threeSentences = await onRequestPost({
  request: request({ ...validBody, answerCn: "不了。我太累了。你们打吧。" }),
  env: {
    AI: {
      async run() {
        threeSentenceAttempts += 1;
        return threeSentenceAttempts === 1
          ? { translated_text: "No. I am too tired. You play." }
          : { response: "No. I am too tired. You two play." };
      },
    },
  },
});
assert.equal(threeSentences.status, 200);
assert.equal((await threeSentences.json()).english, "No. I am too tired. You two play.");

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

let unsafeFallbackAttempts = 0;
const unsafeFallback = await onRequestPost({
  request: request(validBody),
  env: {
    AI: {
      async run() {
        unsafeFallbackAttempts += 1;
        return unsafeFallbackAttempts === 1
          ? { translated_text: "I am tired, so I will stop." }
          : { response: "I'm too tired." };
      },
    },
  },
});
assert.equal(unsafeFallback.status, 502);
assert.equal((await unsafeFallback.json()).error.code, "TRANSLATION_FAILED");

const invalid = await onRequestPost({ request: request({ ...validBody, answerCn: "" }), env: { AI: {} } });
assert.equal(invalid.status, 400);

const nullBody = await onRequestPost({ request: request(null), env: { AI: {} } });
assert.equal(nullBody.status, 400);
assert.equal((await nullBody.json()).error.code, "INVALID_BODY");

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

const nativeOrigin = "http://localhost";
const preflight = onRequestOptions({
  request: new Request("https://saybit.test/api/translate-answer", {
    method: "OPTIONS",
    headers: { Origin: nativeOrigin },
  }),
});
assert.equal(preflight.status, 204);
assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), nativeOrigin);
const blockedPreflight = onRequestOptions({
  request: new Request("https://saybit.test/api/translate-answer", {
    method: "OPTIONS",
    headers: { Origin: "https://malicious.example" },
  }),
});
assert.equal(blockedPreflight.status, 403);

const nativeResponse = await onRequestPost({
  request: request(validBody, { Origin: nativeOrigin }),
  env: {
    AI: {
      async run(model) {
        return model === "@cf/meta/m2m100-1.2b"
          ? { translated_text: "No, I do not want to. I am too tired." }
          : { response: "No, I don't want to. I'm too tired." };
      },
    },
  },
});
assert.equal(nativeResponse.headers.get("Access-Control-Allow-Origin"), nativeOrigin);

for (let index = 0; index < 10; index += 1) {
  const allowed = await onRequestPost({
    request: request(validBody, {
      "CF-Connecting-IP": "198.51.100.50",
      "X-Saybit-Client": `rotating-client-${index}`,
    }),
    env: {
      AI: {
        async run(model) {
          return model === "@cf/meta/m2m100-1.2b"
            ? { translated_text: "No, I do not want to. I am too tired." }
            : { response: "No, I don't want to. I'm too tired." };
        },
      },
    },
  });
  assert.equal(allowed.status, 200);
}
const rotatedClientBlocked = await onRequestPost({
  request: request(validBody, {
    "CF-Connecting-IP": "198.51.100.50",
    "X-Saybit-Client": "rotating-client-final",
  }),
  env: { AI: {} },
});
assert.equal(rotatedClientBlocked.status, 429);

console.log("PASS: contextual translation completeness and fallback handling");

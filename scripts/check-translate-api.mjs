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
const success = await onRequestPost({
  request: request(validBody),
  env: {
    AI: {
      async run(model, options) {
        captured = { model, options };
        return { response: `"Not this time—I'm too tired."` };
      },
    },
  },
});
assert.equal(success.status, 200);
assert.deepEqual(await success.json(), {
  english: "Not this time—I'm too tired.",
  chinese: "不了，我太累了。",
  model: "@cf/qwen/qwen3-30b-a3b-fp8",
});
assert.equal(captured.model, "@cf/qwen/qwen3-30b-a3b-fp8");
assert.equal(typeof captured.options.prompt, "string");
assert.match(captured.options.prompt, /Do you want one more game/);
assert.match(captured.options.prompt, /不了，我太累了/);
assert.match(captured.options.prompt, /\/no_think/);

const attemptedModels = [];
const fallback = await onRequestPost({
  request: request(validBody),
  env: {
    AI: {
      async run(model) {
        attemptedModels.push(model);
        return model === "@cf/qwen/qwen3-30b-a3b-fp8"
          ? { response: "Okay, the user is in a badminton court and the learner answered something which translates to..." }
          : { response: "Sorry, I'm just too good." };
      },
    },
  },
});
assert.equal(fallback.status, 200);
assert.deepEqual(attemptedModels, ["@cf/qwen/qwen3-30b-a3b-fp8", "@cf/meta/llama-3.1-8b-instruct"]);
assert.equal((await fallback.json()).english, "Sorry, I'm just too good.");

const invalid = await onRequestPost({ request: request({ ...validBody, answerCn: "" }), env: { AI: {} } });
assert.equal(invalid.status, 400);

const missingBinding = await onRequestPost({ request: request(validBody), env: {} });
assert.equal(missingBinding.status, 503);

console.log("PASS: Qwen contextual translation API validation and response handling");

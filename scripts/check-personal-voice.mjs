import assert from "node:assert/strict";
import fs from "node:fs";
import { onRequestOptions, onRequestPost } from "../functions/api/personal-voice.js";

const originalFetch = globalThis.fetch;
const env = {
  DASHSCOPE_API_KEY: "sk-test-secret",
  DASHSCOPE_WORKSPACE_ID: "ws-test123",
  PERSONAL_VOICE_TOKEN_SECRET: "test-token-secret-at-least-32-characters",
};
const voiceId = "cosyvoice-v3.5-flash-saybit-test123456789";
const clientId = "voice-test-client";

const html = fs.readFileSync("app/index.html", "utf8");
const main = fs.readFileSync("app/main.js", "utf8");
const client = fs.readFileSync("app/personal-voice.js", "utf8");
const api = fs.readFileSync("functions/api/personal-voice.js", "utf8");
const worker = fs.readFileSync("app/service-worker.js", "utf8");
assert.match(html, /personal-voice\.js\?v=53/);
assert.match(html, /main\.js\?v=55/);
assert.match(html, /personal-voice\.css\?v=53/);
assert.match(main, /SaybitPersonalVoice\?\.renderSetup/);
assert.match(main, /SaybitPersonalVoice\?\.renderButton/);
assert.match(client, /minimumSeconds = 8/);
assert.match(client, /你准备好了吗/);
assert.match(client, /personal-voice-details/);
assert.match(client, /data-style=/);
assert.match(client, /personalVoiceIcon/);
assert.match(client, /viewBox="0 0 24 24"/);
assert.match(client, /data-personal-voice-action="delete"/);
assert.match(client, /new Blob\(\[buffer\], \{ type: "audio\/wav" \}\)/);
assert.doesNotMatch(client, /DASHSCOPE_API_KEY/);
assert.match(api, /cosyvoice-v3\.5-flash/);
const instructions = [...api.matchAll(/(?:clear|natural|playful): "([^"]+)"/g)].map((match) => match[1]);
assert.equal(instructions.length, 3);
assert.equal(instructions.every((instruction) => instruction.length <= 100), true);
assert.match(api, /X-DashScope-OssResourceResolve/);
assert.match(worker, /saybit-static-v55/);

function enrollRequest({ type = "audio/wav", bytes = 256, ip = "192.0.2.80", origin } = {}) {
  const form = new FormData();
  form.append("action", "enroll");
  form.append("reference", new Blob([new Uint8Array(bytes)], { type }), "reference.wav");
  const headers = { "CF-Connecting-IP": ip, "X-Saybit-Client": clientId };
  if (origin) headers.Origin = origin;
  return new Request("https://saybit.test/api/personal-voice", { method: "POST", headers, body: form });
}

function jsonRequest(body, { ip = "192.0.2.90", client = clientId, origin } = {}) {
  const headers = { "Content-Type": "application/json", "CF-Connecting-IP": ip, "X-Saybit-Client": client };
  if (origin) headers.Origin = origin;
  return new Request("https://saybit.test/api/personal-voice", { method: "POST", headers, body: JSON.stringify(body) });
}

const calls = [];
globalThis.fetch = async (url, options = {}) => {
  const address = String(url);
  calls.push({ address, options });
  if (address.startsWith("https://dashscope.aliyuncs.com/api/v1/uploads?")) {
    assert.equal(options.headers.Authorization, "Bearer sk-test-secret");
    return Response.json({
      data: {
        policy: "policy",
        signature: "signature",
        upload_dir: "dashscope-instant/test",
        upload_host: "https://dashscope-file-test.oss-cn-beijing.aliyuncs.com",
        oss_access_key_id: "LTA-test",
        x_oss_object_acl: "private",
        x_oss_forbid_overwrite: "true",
      },
    });
  }
  if (address === "https://dashscope-file-test.oss-cn-beijing.aliyuncs.com") {
    assert.ok(options.body instanceof FormData);
    assert.equal(options.body.get("success_action_status"), "200");
    assert.match(options.body.get("key"), /^dashscope-instant\/test\/saybit-.*\.wav$/);
    return new Response(null, { status: 200 });
  }

  assert.equal(address.startsWith("https://ws-test123.cn-beijing.maas.aliyuncs.com/api/v1/"), true);
  assert.equal(options.headers.Authorization, "Bearer sk-test-secret");
  const body = JSON.parse(options.body);
  if (body.input.action === "create_voice") {
    assert.equal(options.headers["X-DashScope-OssResourceResolve"], "enable");
    assert.equal(body.input.target_model, "cosyvoice-v3.5-flash");
    assert.equal(body.input.language_hints[0], "zh");
    assert.match(body.input.url, /^oss:\/\/dashscope-instant\/test\//);
    return Response.json({ output: { voice_id: voiceId }, usage: { count: 1 } });
  }
  if (body.input.action === "query_voice") {
    return Response.json({ output: { status: "OK", target_model: "cosyvoice-v3.5-flash" } });
  }
  if (body.input.action === "delete_voice") {
    return Response.json({ output: {}, usage: { count: 1 } });
  }
  assert.equal(body.model, "cosyvoice-v3.5-flash");
  assert.equal(body.input.voice, voiceId);
  assert.equal(body.input.language_hints[0], "en");
  assert.equal(body.input.text, "I'm ready for one more game.");
  assert.match(body.input.instruction, /relaxed, confident conversation/);
  return Response.json({
    output: {
      finish_reason: "stop",
      audio: { url: "http://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/test/saybit.wav?sig=test" },
    },
    usage: { characters: 28 },
  });
};

const enrolled = await onRequestPost({ request: enrollRequest(), env });
assert.equal(enrolled.status, 200);
const enrollment = await enrolled.json();
assert.equal(enrollment.model, "cosyvoice-v3.5-flash");
assert.equal(enrollment.expiresIn, 7200);
assert.match(enrollment.voiceToken, /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/);

const synthesized = await onRequestPost({
  request: jsonRequest({ action: "synthesize", voiceToken: enrollment.voiceToken, text: "I'm ready for one more game." }),
  env,
});
assert.equal(synthesized.status, 200);
assert.deepEqual(await synthesized.json(), {
  audioUrl: "https://dashscope-result-bj.oss-cn-beijing.aliyuncs.com/test/saybit.wav?sig=test",
  model: "cosyvoice-v3.5-flash",
});

const deleted = await onRequestPost({
  request: jsonRequest({ action: "delete", voiceToken: enrollment.voiceToken }, { ip: "192.0.2.91" }),
  env,
});
assert.equal(deleted.status, 204);
assert.equal(calls.some((call) => call.options.body?.includes?.('"action":"delete_voice"')), true);

const missingKey = await onRequestPost({ request: enrollRequest({ ip: "192.0.2.81" }), env: {} });
assert.equal(missingKey.status, 503);
assert.equal((await missingKey.json()).error.code, "VOICE_SERVICE_UNAVAILABLE");

const wrongType = await onRequestPost({ request: enrollRequest({ type: "audio/webm", ip: "192.0.2.82" }), env });
assert.equal(wrongType.status, 415);

const oversized = await onRequestPost({ request: enrollRequest({ bytes: 4_000_001, ip: "192.0.2.83" }), env });
assert.equal(oversized.status, 413);

const chineseText = await onRequestPost({
  request: jsonRequest({ action: "synthesize", voiceToken: enrollment.voiceToken, text: "我要打羽毛球。" }, { ip: "192.0.2.84" }),
  env,
});
assert.equal(chineseText.status, 400);
assert.equal((await chineseText.json()).error.code, "ENGLISH_REQUIRED");

const invalidStyle = await onRequestPost({
  request: jsonRequest({ action: "synthesize", voiceToken: enrollment.voiceToken, text: "Hello.", style: "angry" }, { ip: "192.0.2.86" }),
  env,
});
assert.equal(invalidStyle.status, 400);
assert.equal((await invalidStyle.json()).error.code, "STYLE_INVALID");

const tampered = await onRequestPost({
  request: jsonRequest({ action: "synthesize", voiceToken: `${enrollment.voiceToken}x`, text: "Hello." }, { ip: "192.0.2.85" }),
  env,
});
assert.equal(tampered.status, 401);
assert.equal((await tampered.json()).error.code, "VOICE_SESSION_INVALID");

const nativeOrigin = "capacitor://localhost";
const preflight = onRequestOptions({
  request: new Request("https://saybit.test/api/personal-voice", { method: "OPTIONS", headers: { Origin: nativeOrigin } }),
});
assert.equal(preflight.status, 204);
assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), nativeOrigin);

const blocked = onRequestOptions({
  request: new Request("https://saybit.test/api/personal-voice", { method: "OPTIONS", headers: { Origin: "https://malicious.example" } }),
});
assert.equal(blocked.status, 403);

globalThis.fetch = originalFetch;
console.log("PASS: personal voice enrolls, synthesizes, and deletes CosyVoice through server-side credentials");

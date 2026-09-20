const MODEL = "cosyvoice-v3.5-flash";
const ENROLLMENT_MODEL = "voice-enrollment";
const DASHSCOPE_UPLOADS_URL = "https://dashscope.aliyuncs.com/api/v1/uploads";
const MAX_TEXT_LENGTH = 300;
const MAX_AUDIO_BYTES = 4_000_000;
const TOKEN_TTL_SECONDS = 2 * 60 * 60;
const RATE_WINDOW_SECONDS = 60;
const ACTION_RATE_LIMITS = { enroll: 2, synthesize: 6 };
const STYLE_INSTRUCTIONS = Object.freeze({
  clear: "Speak clearly and warmly, with natural stress and pauses. Sound friendly, not like an announcer.",
  natural: "Speak in a relaxed, confident conversation. Vary the pitch naturally and emphasize the key words.",
  playful: "Speak to a close friend with light teasing and lively rhythm. Keep it natural, not theatrical.",
});
const ALLOWED_APP_ORIGINS = new Set([
  "http://localhost",
  "https://localhost",
  "capacitor://localhost",
  "ionic://localhost",
]);
const ALLOWED_AUDIO_TYPES = new Set([
  "audio/wav",
  "audio/x-wav",
  "audio/mpeg",
  "audio/mp4",
]);
const localRateLimits = new Map();

export async function onRequestPost(context) {
  const response = await handlePost(context);
  return withCors(response, context.request);
}

export function onRequestOptions({ request }) {
  const origin = request.headers.get("Origin");
  if (!ALLOWED_APP_ORIGINS.has(origin)) return new Response(null, { status: 403 });
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Saybit-Client",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    },
  });
}

async function handlePost({ request, env }) {
  if (!env.DASHSCOPE_API_KEY) {
    return jsonError("VOICE_SERVICE_UNAVAILABLE", "个人音色服务尚未配置。", 503);
  }

  let input;
  try {
    input = await parseInput(request);
  } catch {
    return jsonError("INVALID_BODY", "请求格式不正确。", 400);
  }

  const action = cleanText(input.action, 32);
  if (!Object.hasOwn({ enroll: true, synthesize: true, delete: true }, action)) {
    return jsonError("ACTION_INVALID", "个人音色操作不正确。", 400);
  }

  const clientId = cleanClientId(request.headers.get("X-Saybit-Client"));
  if (!clientId) return jsonError("CLIENT_REQUIRED", "缺少有效的客户端标识。", 400);

  const connectingIp = cleanNetworkId(request.headers.get("CF-Connecting-IP"));
  const rateKey = connectingIp || clientId;
  const limit = ACTION_RATE_LIMITS[action];
  if (limit && !allowRequest(`${action}:${rateKey}`, limit)) {
    return jsonError("RATE_LIMITED", "个人音色请求有点频繁，请一分钟后再试。", 429, { "Retry-After": "60" });
  }

  try {
    if (action === "enroll") return await enrollVoice(input.reference, clientId, env);

    const token = cleanText(input.voiceToken, 4096);
    const payload = await verifyVoiceToken(token, clientId, env);
    if (!payload) return jsonError("VOICE_SESSION_INVALID", "个人音色会话已失效，请重新录制或生成。", 401);

    if (action === "delete") {
      await deleteVoice(payload.voiceId, env);
      return new Response(null, { status: 204, headers: { "Cache-Control": "no-store, max-age=0" } });
    }

    const text = cleanText(input.text, MAX_TEXT_LENGTH + 1);
    if (!text) return jsonError("TEXT_REQUIRED", "缺少要朗读的英文。", 400);
    if (text.length > MAX_TEXT_LENGTH) return jsonError("TEXT_TOO_LONG", "单次朗读不能超过 300 个字符。", 400);
    if (!isEnglishText(text)) return jsonError("ENGLISH_REQUIRED", "个人音色实验当前只朗读英文。", 400);
    const style = cleanText(input.style, 16);
    if (style && !Object.hasOwn(STYLE_INSTRUCTIONS, style)) {
      return jsonError("STYLE_INVALID", "朗读语气不正确。", 400);
    }

    await waitUntilVoiceReady(payload.voiceId, env);
    const audioUrl = await synthesize(text, payload.voiceId, style || "natural", env);
    return Response.json(
      { audioUrl, model: MODEL },
      { headers: { "Cache-Control": "private, no-store, max-age=0" } },
    );
  } catch (error) {
    const mapped = mapServiceError(error);
    console.error(`[Saybit] personal voice ${action} failed: ${mapped.log}`);
    return jsonError(mapped.code, mapped.message, mapped.status);
  }
}

async function enrollVoice(reference, clientId, env) {
  if (!(reference instanceof File)) return jsonError("REFERENCE_REQUIRED", "请先录制参考声音。", 400);
  if (!ALLOWED_AUDIO_TYPES.has(reference.type)) return jsonError("AUDIO_TYPE_UNSUPPORTED", "参考录音格式暂不支持。", 415);
  if (!reference.size || reference.size > MAX_AUDIO_BYTES) {
    return jsonError("AUDIO_SIZE_INVALID", "参考录音过大，请重新录制 8 到 15 秒。", 413);
  }

  const referenceUrl = await uploadReference(reference, env.DASHSCOPE_API_KEY);
  const data = await dashscopeJson(env, "/api/v1/services/audio/tts/customization", {
    model: ENROLLMENT_MODEL,
    input: {
      action: "create_voice",
      target_model: MODEL,
      prefix: "saybit",
      url: referenceUrl,
      language_hints: ["zh"],
      max_prompt_audio_length: 15,
      enable_preprocess: false,
      enable_volume_normalization: "false",
    },
  }, { "X-DashScope-OssResourceResolve": "enable" });

  const voiceId = data?.output?.voice_id;
  if (!isVoiceId(voiceId)) throw new ServiceError("UPSTREAM_RESPONSE_INVALID", "阿里云没有返回有效音色。", 502);
  let voiceToken;
  try {
    voiceToken = await createVoiceToken({ voiceId, clientId }, env);
  } catch (error) {
    await deleteVoice(voiceId, env).catch(() => {});
    throw error;
  }
  return Response.json(
    { voiceToken, model: MODEL, expiresIn: TOKEN_TTL_SECONDS },
    { headers: { "Cache-Control": "private, no-store, max-age=0" } },
  );
}

async function uploadReference(reference, apiKey) {
  const policyUrl = new URL(DASHSCOPE_UPLOADS_URL);
  policyUrl.searchParams.set("action", "getPolicy");
  policyUrl.searchParams.set("model", ENROLLMENT_MODEL);
  const policyResponse = await fetch(policyUrl, {
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
  });
  const policyPayload = await policyResponse.json().catch(() => ({}));
  if (!policyResponse.ok) throw upstreamError(policyResponse.status, policyPayload);

  const policy = policyPayload?.data;
  if (!isAliyunHttpsUrl(policy?.upload_host) || !isSafeUploadPolicy(policy)) {
    throw new ServiceError("UPLOAD_POLICY_INVALID", "阿里云临时上传凭证无效。", 502);
  }

  const extension = reference.type === "audio/mpeg" ? "mp3" : reference.type === "audio/mp4" ? "m4a" : "wav";
  const key = `${policy.upload_dir}/saybit-${crypto.randomUUID()}.${extension}`;
  const form = new FormData();
  form.append("OSSAccessKeyId", policy.oss_access_key_id);
  form.append("Signature", policy.signature);
  form.append("policy", policy.policy);
  form.append("x-oss-object-acl", policy.x_oss_object_acl);
  form.append("x-oss-forbid-overwrite", policy.x_oss_forbid_overwrite);
  form.append("key", key);
  form.append("success_action_status", "200");
  form.append("file", reference, `saybit-reference.${extension}`);

  const uploadResponse = await fetch(policy.upload_host, { method: "POST", body: form });
  if (!uploadResponse.ok) {
    throw new ServiceError("REFERENCE_UPLOAD_FAILED", "参考录音上传失败，请稍后重试。", 502, uploadResponse.status);
  }
  return `oss://${key}`;
}

async function waitUntilVoiceReady(voiceId, env) {
  const maxAttempts = 31;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const data = await dashscopeJson(env, "/api/v1/services/audio/tts/customization", {
      model: ENROLLMENT_MODEL,
      input: { action: "query_voice", voice_id: voiceId },
    });
    const status = data?.output?.status;
    if (status === "OK") return;
    if (status === "UNDEPLOYED") {
      await deleteVoice(voiceId, env).catch(() => {});
      throw new ServiceError("VOICE_REJECTED", "参考录音未通过音色创建，请在安静环境重新录制本人声音。", 422);
    }
    if (status !== "DEPLOYING") {
      throw new ServiceError("VOICE_STATUS_INVALID", "个人音色状态异常，请稍后重试。", 502);
    }
    if (attempt < maxAttempts - 1) await delay(1500);
  }
  throw new ServiceError("VOICE_PREPARING", "个人音色准备时间较长，请再等几秒后点击同一按钮。", 409);
}

async function synthesize(text, voiceId, style, env) {
  const data = await dashscopeJson(env, "/api/v1/services/audio/tts/SpeechSynthesizer", {
    model: MODEL,
    input: {
      text,
      voice: voiceId,
      format: "wav",
      sample_rate: 24000,
      language_hints: ["en"],
      rate: 0.95,
      instruction: STYLE_INSTRUCTIONS[style],
    },
  });
  const audioUrl = normalizeAliyunAudioUrl(data?.output?.audio?.url);
  if (!audioUrl) throw new ServiceError("AUDIO_URL_INVALID", "阿里云没有返回有效音频。", 502);
  return audioUrl;
}

async function deleteVoice(voiceId, env) {
  await dashscopeJson(env, "/api/v1/services/audio/tts/customization", {
    model: ENROLLMENT_MODEL,
    input: { action: "delete_voice", voice_id: voiceId },
  });
}

async function dashscopeJson(env, path, body, extraHeaders = {}) {
  let response;
  try {
    response = await fetch(`${dashscopeBaseUrl(env)}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.DASHSCOPE_API_KEY}`,
        "Content-Type": "application/json",
        ...extraHeaders,
      },
      body: JSON.stringify(body),
    });
  } catch (error) {
    throw new ServiceError("UPSTREAM_UNREACHABLE", "暂时无法连接个人音色服务，请稍后重试。", 502, error?.message);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data?.code) throw upstreamError(response.status, data);
  return data;
}

function dashscopeBaseUrl(env) {
  const workspaceId = cleanText(env.DASHSCOPE_WORKSPACE_ID, 64);
  if (workspaceId && /^[a-z0-9][a-z0-9-]{0,62}$/i.test(workspaceId)) {
    return `https://${workspaceId}.cn-beijing.maas.aliyuncs.com`;
  }
  return "https://dashscope.aliyuncs.com";
}

async function parseInput(request) {
  const contentType = request.headers.get("Content-Type") || "";
  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    return { action: form.get("action"), reference: form.get("reference") };
  }
  const body = await request.json();
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("invalid body");
  return body;
}

async function createVoiceToken({ voiceId, clientId }, env) {
  const payload = encodeBase64Url(JSON.stringify({ v: 1, voiceId, clientId, exp: Date.now() + TOKEN_TTL_SECONDS * 1000 }));
  const signature = await sign(payload, env);
  return `${payload}.${signature}`;
}

async function verifyVoiceToken(token, clientId, env) {
  if (!token || token.length > 4096) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return null;
  const valid = await verifySignature(payload, signature, env).catch(() => false);
  if (!valid) return null;
  try {
    const data = JSON.parse(decodeBase64Url(payload));
    if (data.v !== 1 || data.clientId !== clientId || data.exp < Date.now() || !isVoiceId(data.voiceId)) return null;
    return data;
  } catch {
    return null;
  }
}

async function sign(value, env) {
  const key = await hmacKey(env);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return encodeBase64Url(String.fromCharCode(...new Uint8Array(signature)));
}

async function verifySignature(value, signature, env) {
  const key = await hmacKey(env);
  const bytes = Uint8Array.from(decodeBase64Url(signature), (character) => character.charCodeAt(0));
  return crypto.subtle.verify("HMAC", key, bytes, new TextEncoder().encode(value));
}

function hmacKey(env) {
  const secret = env.PERSONAL_VOICE_TOKEN_SECRET || env.DASHSCOPE_API_KEY;
  return crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

function encodeBase64Url(value) {
  return btoa(value).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/g, "");
}

function decodeBase64Url(value) {
  const base64 = value.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return atob(base64);
}

function cleanText(value, maxLength) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength)
    : "";
}

function isEnglishText(value) {
  return /[a-z]/i.test(value) && !/[\u3400-\u9fff]/u.test(value);
}

function isVoiceId(value) {
  return typeof value === "string" && value.startsWith(`${MODEL}-saybit-`) && /^[a-zA-Z0-9._-]{16,200}$/.test(value);
}

function isSafeUploadPolicy(policy) {
  return ["policy", "signature", "upload_dir", "oss_access_key_id", "x_oss_object_acl", "x_oss_forbid_overwrite"]
    .every((key) => typeof policy?.[key] === "string" && policy[key].length > 0);
}

function isAliyunHttpsUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "aliyuncs.com" || url.hostname.endsWith(".aliyuncs.com"));
  } catch {
    return false;
  }
}

function normalizeAliyunAudioUrl(value) {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    if (url.hostname !== "aliyuncs.com" && !url.hostname.endsWith(".aliyuncs.com")) return "";
    url.protocol = "https:";
    return url.toString();
  } catch {
    return "";
  }
}

function cleanClientId(value) {
  return typeof value === "string" && /^[a-zA-Z0-9-]{8,80}$/.test(value) ? value : "";
}

function cleanNetworkId(value) {
  return typeof value === "string" && /^[a-fA-F0-9.:]{3,64}$/.test(value) ? value : "";
}

function allowRequest(key, limit) {
  const windowId = Math.floor(Date.now() / (RATE_WINDOW_SECONDS * 1000));
  const storageKey = `personal-voice:${windowId}:${key}`;
  const current = localRateLimits.get(storageKey) || 0;
  if (current >= limit) return false;
  localRateLimits.set(storageKey, current + 1);
  if (localRateLimits.size > 500) {
    for (const storedKey of localRateLimits.keys()) {
      if (!storedKey.startsWith(`personal-voice:${windowId}:`)) localRateLimits.delete(storedKey);
    }
  }
  return true;
}

function upstreamError(status, data) {
  const code = cleanText(data?.code, 100) || `HTTP_${status}`;
  const detail = cleanText(data?.message, 180);
  if (status === 401 || status === 403 || /Authentication|Unauthorized|Permission/i.test(code)) {
    return new ServiceError("VOICE_AUTH_FAILED", "阿里云个人音色服务认证或权限校验失败，请检查北京地域 API Key。", 502, code);
  }
  if (status === 429 || /RateLimit|Throttl/i.test(code)) {
    return new ServiceError("VOICE_UPSTREAM_BUSY", "阿里云个人音色服务繁忙，请稍后重试。", 503, code);
  }
  if (/Quota|Arrear|Balance|FreeTier/i.test(`${code} ${detail}`)) {
    return new ServiceError("VOICE_QUOTA_EXHAUSTED", "阿里云额度不足或欠费，请检查百炼账户。", 503, code);
  }
  return new ServiceError("VOICE_UPSTREAM_FAILED", detail || "阿里云个人音色生成失败，请稍后重试。", 502, code);
}

function mapServiceError(error) {
  if (error instanceof ServiceError) {
    return { code: error.code, message: error.message, status: error.status, log: `${error.code} (${error.detail || error.status})` };
  }
  return { code: "VOICE_GENERATION_FAILED", message: "暂时没能生成个人音色，请稍后重试。", status: 502, log: error?.message || "unknown error" };
}

class ServiceError extends Error {
  constructor(code, message, status, detail = "") {
    super(message);
    this.code = code;
    this.status = status;
    this.detail = detail;
  }
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function jsonError(code, message, status, extraHeaders = {}) {
  return Response.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store, max-age=0", ...extraHeaders } },
  );
}

function withCors(response, request) {
  const origin = request.headers.get("Origin");
  if (!ALLOWED_APP_ORIGINS.has(origin)) return response;
  const headers = new Headers(response.headers);
  headers.set("Access-Control-Allow-Origin", origin);
  headers.append("Vary", "Origin");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

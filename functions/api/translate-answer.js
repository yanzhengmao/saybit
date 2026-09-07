const MODEL = "@cf/qwen/qwen3-30b-a3b-fp8";
const FALLBACK_MODEL = "@cf/meta/llama-3.1-8b-instruct";
const MAX_INPUT_LENGTH = 120;

export async function onRequestPost({ request, env }) {
  if (!env.AI) return jsonError("AI_BINDING_MISSING", "翻译服务尚未配置，请稍后再试。", 503);

  let input;
  try {
    input = await request.json();
  } catch {
    return jsonError("INVALID_JSON", "请求格式不正确。", 400);
  }

  const answerCn = cleanText(input.answerCn, MAX_INPUT_LENGTH);
  const questionEn = cleanText(input.questionEn, 240);
  const questionCn = cleanText(input.questionCn, 240);
  const scene = cleanText(input.scene, 120);

  if (!answerCn) return jsonError("ANSWER_REQUIRED", "请先输入中文回答。", 400);
  if (!questionEn) return jsonError("QUESTION_REQUIRED", "缺少当前英文问题。", 400);

  const prompt = `/no_think
Translate this Chinese reply into one natural spoken-English sentence.
Use the question only as context. Preserve the reply's exact meaning and tone.
Return English only, maximum 20 words. No explanation, Chinese, alternatives, or added details.
Question: ${questionEn}
Chinese reply: ${answerCn}`;

  let lastError;
  for (const model of [MODEL, FALLBACK_MODEL]) {
    try {
      const result = await env.AI.run(model, {
        prompt,
        max_tokens: 256,
        temperature: 0.2,
        top_p: 0.9,
        stream: false,
      });
      const english = normalizeEnglish(extractText(result));
      if (!isUsableTranslation(english)) throw new Error("Workers AI returned analysis instead of a translation");

      return Response.json(
        { english, chinese: answerCn, model },
        { headers: { "Cache-Control": "no-store, max-age=0" } },
      );
    } catch (error) {
      lastError = error;
      console.warn(`[Saybit] model unavailable: ${model}`);
    }
  }

  console.error("[Saybit] contextual translation failed", lastError);
  return jsonError("TRANSLATION_FAILED", "暂时没能生成英文，请稍后重试。", 502);
}

function extractText(result) {
  if (typeof result === "string") return result;
  if (typeof result?.response === "string") return result.response;
  if (typeof result?.result?.response === "string") return result.result.response;
  if (typeof result?.choices?.[0]?.message?.content === "string") return result.choices[0].message.content;
  return "";
}

function normalizeEnglish(value) {
  let text = String(value || "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/^```(?:text|english)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const translatedQuote = text.match(/(?:translates? to|translation(?: is)?|final answer)\s*[:：]?\s*[“"]([^”"]+)[”"]/i);
  if (translatedQuote) text = translatedQuote[1];
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length > 1) text = lines.at(-1);
  return text
    .replace(/^(?:translation|english|answer|final answer)\s*:\s*/i, "")
    .replace(/^[“”"']+|[“”"']+$/g, "")
    .trim()
    .slice(0, 240);
}

function isUsableTranslation(value) {
  if (!value || value.split(/\s+/).length > 24 || /[\u3400-\u9fff]/u.test(value)) return false;
  if ((value.match(/[.!?]/g) || []).length > 2) return false;
  return !/(?:the user|the learner|learner answered|learner data|which translates|translation is|question is|they want to|in this context|context:|chinese reply:)/i.test(value);
}

function cleanText(value, maxLength) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength)
    : "";
}

function jsonError(code, message, status) {
  return Response.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}

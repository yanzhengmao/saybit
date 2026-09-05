const TASTES = new Set(["spotlight", "plain", "witty", "movie"]);

export async function onRequestGet({ request, env }) {
  assertBinding(env.DB, "DB");

  const url = new URL(request.url);
  const previewOffset = parseInteger(url.searchParams.get("day"), 0);
  const requestedTaste = normalizeTaste(url.searchParams.get("taste"));
  const requestedIntent = sanitizeIntentKey(url.searchParams.get("intent"));

  const date = new Date();
  date.setUTCDate(date.getUTCDate() + previewOffset);

  const dateKey = date.toISOString().slice(0, 10);
  const dayIndex = Math.floor(date.getTime() / 86400000);
  const intent = requestedIntent
    ? await getIntent(env.DB, requestedIntent)
    : await pickIntent(env.DB, dayIndex);
  const tone = requestedTaste === "spotlight" ? intent.spotlight_tone : requestedTaste;
  const variant = await pickVariant(env.DB, intent.intent_key, tone);
  const variants = await listVariants(env.DB, intent.intent_key);
  const wallpaper = await pickDailyRow(env.DB, "wallpapers", dayIndex * 7);

  return Response.json(
    {
      date: dateKey,
      previewOffset,
      intentKey: intent.intent_key,
      meaning: intent.meaning,
      taste: requestedTaste,
      tone: variant.tone,
      scenario: intent.scenario,
      phrase: variant.phrase,
      translation: variant.translation,
      hook: variant.hook,
      variants,
      source: "saybit-d1",
      limits: {
        freeTasteChangesPerDay: 1,
        proUnlimitedTasteChanges: true,
      },
      wallpaper: {
        name: wallpaper.title,
        src: `${url.origin}/api/image?id=${wallpaper.id}`,
        credit: wallpaper.credit,
        sourceUrl: wallpaper.source_url,
        overlayTop: "rgba(10,14,12,0.16)",
        overlayBottom: "rgba(8,14,12,0.62)",
      },
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}

async function listVariants(db, intentKey) {
  const { results } = await db
    .prepare(
      "SELECT tone, phrase, translation, hook FROM expression_variants_v2 WHERE active = 1 AND intent_key = ? ORDER BY CASE tone WHEN 'plain' THEN 1 WHEN 'witty' THEN 2 WHEN 'movie' THEN 3 ELSE 4 END",
    )
    .bind(intentKey)
    .all();

  return results || [];
}

async function pickIntent(db, seed) {
  return pickDailyRow(db, "expression_intents_v2", seed);
}

async function getIntent(db, intentKey) {
  const intent = await db
    .prepare("SELECT * FROM expression_intents_v2 WHERE active = 1 AND intent_key = ?")
    .bind(intentKey)
    .first();

  if (!intent) {
    return pickIntent(db, 0);
  }

  return intent;
}

async function pickVariant(db, intentKey, tone) {
  const exact = await db
    .prepare(
      "SELECT * FROM expression_variants_v2 WHERE active = 1 AND intent_key = ? AND tone = ? ORDER BY id LIMIT 1",
    )
    .bind(intentKey, tone)
    .first();

  if (exact) return exact;

  const fallback = await db
    .prepare("SELECT * FROM expression_variants_v2 WHERE active = 1 AND intent_key = ? ORDER BY id LIMIT 1")
    .bind(intentKey)
    .first();

  if (!fallback) {
    throw new Error(`No variants for intent: ${intentKey}`);
  }

  return fallback;
}

async function pickDailyRow(db, table, seed) {
  const countRow = await db.prepare(`SELECT COUNT(*) AS count FROM ${table} WHERE active = 1`).first();
  const count = countRow?.count || 0;

  if (!count) {
    throw new Error(`${table} has no active rows`);
  }

  const offset = Math.abs(seed) % count;
  return db
    .prepare(`SELECT * FROM ${table} WHERE active = 1 ORDER BY id LIMIT 1 OFFSET ?`)
    .bind(offset)
    .first();
}

function normalizeTaste(value) {
  if (!value) return "spotlight";
  const normalized = value.toLowerCase();
  return TASTES.has(normalized) ? normalized : "spotlight";
}

function sanitizeIntentKey(value) {
  if (!value || !/^[a-z0-9_]+$/.test(value)) return "";
  return value;
}

function parseInteger(value, fallback) {
  const parsed = Number.parseInt(value || `${fallback}`, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function assertBinding(binding, name) {
  if (!binding) {
    throw new Error(`Missing Cloudflare binding: ${name}`);
  }
}

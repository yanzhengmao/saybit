const FALLBACK_IMAGE = "https://picsum.photos/seed/saybit-fallback/720/1280";
const ALLOWED_HOSTS = new Set([
  "images.rawpixel.com",
  "d2o4rrq92x9csx.cloudfront.net",
  "blissd.co",
  "pixaii.com",
  "cdn.wallpapersafari.com",
  "picsum.photos",
]);

export async function onRequestGet({ request, env }) {
  assertBinding(env.DB, "DB");

  const url = new URL(request.url);
  const id = Number.parseInt(url.searchParams.get("id") || "1", 10);
  const wallpaper = await env.DB.prepare("SELECT * FROM wallpapers WHERE active = 1 AND id = ?")
    .bind(Number.isFinite(id) ? id : 1)
    .first();

  const imageUrl = wallpaper?.image_url || FALLBACK_IMAGE;
  return proxyImage(imageUrl);
}

async function proxyImage(imageUrl) {
  try {
    const parsed = new URL(imageUrl);
    if (!ALLOWED_HOSTS.has(parsed.hostname)) throw new Error("Image host is not allowed");

    const response = await fetchImage(parsed.toString());

    if (!response.ok || !response.body) throw new Error(`Image failed: ${response.status}`);

    return imageResponse(response);
  } catch (error) {
    console.error(error);
    const fallback = await fetchImage(FALLBACK_IMAGE);
    return imageResponse(fallback);
  }
}

function fetchImage(url) {
  return fetch(url, {
    headers: {
      Accept: "image/avif,image/webp,image/jpeg,image/png,image/*",
      "User-Agent": "Saybit/1.0",
    },
  });
}

function imageResponse(response) {
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "no-store, max-age=0");
  headers.set("Access-Control-Allow-Origin", "*");
  return new Response(response.body, {
    status: response.status,
    headers,
  });
}

function assertBinding(binding, name) {
  if (!binding) {
    throw new Error(`Missing Cloudflare binding: ${name}`);
  }
}

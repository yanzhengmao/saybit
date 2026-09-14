export function onRequest() {
  return retiredApiResponse();
}

function retiredApiResponse() {
  return Response.json(
    { error: { code: "API_RETIRED", message: "该图片接口已停用。" } },
    { status: 410, headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}

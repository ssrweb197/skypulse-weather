export async function onRequest(context) {
  const { request, env } = context;
  const key = env.WEATHERAPI_KEY;
  if (!key) {
    return Response.json({ error: "Weather API is not configured." }, { status: 503 });
  }
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") || "").trim().slice(0, 80);
  if (q.length < 2) return Response.json([]);
  try {
    const api = new URL("https://api.weatherapi.com/v1/search.json");
    api.searchParams.set("key", key);
    api.searchParams.set("q", q);
    const upstream = await fetch(api.toString(), { headers: { "Accept": "application/json" } });
    const data = await upstream.json();
    if (!upstream.ok) {
      return Response.json({ error: data?.error?.message || "City search is unavailable." }, { status: 502 });
    }
    return Response.json(data, {
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" }
    });
  } catch {
    return Response.json({ error: "City search is temporarily unavailable." }, { status: 502 });
  }
}

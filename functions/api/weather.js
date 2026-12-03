export async function onRequest(context) {
  const { request, env } = context;
  const key = env.WEATHERAPI_KEY;
  if (!key) {
    return Response.json(
      { error: "Weather API key is not configured. Add WEATHERAPI_KEY in Cloudflare Pages Settings → Variables and Secrets." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const incoming = new URL(request.url);
  const q = (incoming.searchParams.get("q") || "Hyderabad").trim().slice(0, 120);
  if (!q) {
    return Response.json(
      { error: "Enter a city, region or postcode to search." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const api = new URL("https://api.weatherapi.com/v1/forecast.json");
    api.searchParams.set("key", key);
    api.searchParams.set("q", q);
    api.searchParams.set("days", "3");
    api.searchParams.set("aqi", "yes");
    api.searchParams.set("alerts", "yes");

    const upstream = await fetch(api.toString(), {
      headers: { "Accept": "application/json" }
    });
    const data = await upstream.json();

    if (!upstream.ok) {
      return Response.json(
        { error: data?.error?.message || "The weather provider could not return this location." },
        {
          status: upstream.status === 400 ? 404 : 502,
          headers: { "Cache-Control": "no-store" }
        }
      );
    }

    return Response.json(data, {
      headers: { "Cache-Control": "public, max-age=300, s-maxage=300" }
    });
  } catch {
    return Response.json(
      { error: "Weather service is temporarily unavailable. Please try again." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/search") {\n      const key = env.WEATHERAPI_KEY;\n      if (!key) return Response.json({ error: "Weather API is not configured." }, { status: 503 });\n      const q = (url.searchParams.get("q") || "").trim().slice(0, 80);\n      if (q.length < 2) return Response.json([]);\n      try {\n        const searchUrl = new URL("https://api.weatherapi.com/v1/search.json");\n        searchUrl.searchParams.set("key", key);\n        searchUrl.searchParams.set("q", q);\n        const upstream = await fetch(searchUrl.toString(), { headers: { "Accept": "application/json" } });\n        const data = await upstream.json();\n        if (!upstream.ok) return Response.json({ error: data?.error?.message || "City search is unavailable." }, { status: 502 });\n        return Response.json(data, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" } });\n      } catch {\n        return Response.json({ error: "City search is temporarily unavailable." }, { status: 502 });\n      }\n    }\n\n    if (url.pathname === "/api/weather") {
      const key = env.WEATHERAPI_KEY;
      if (!key) {
        return Response.json(
          { error: "Weather API key is not configured. Add WEATHERAPI_KEY under Worker Settings → Variables and Secrets." },
          { status: 503, headers: { "Cache-Control": "no-store" } }
        );
      }

      const q = (url.searchParams.get("q") || "Hyderabad").slice(0, 120);
      const upstreamUrl = new URL("https://api.weatherapi.com/v1/forecast.json");
      upstreamUrl.searchParams.set("key", key);
      upstreamUrl.searchParams.set("q", q);
      upstreamUrl.searchParams.set("days", "3");
      upstreamUrl.searchParams.set("aqi", "yes");
      upstreamUrl.searchParams.set("alerts", "yes");

      try {
        const upstream = await fetch(upstreamUrl.toString(), {
          headers: { "Accept": "application/json" }
        });
        const body = await upstream.text();
        let data;
        try {
          data = JSON.parse(body);
        } catch {
          return Response.json(
            { error: "Weather provider returned an invalid response. Please retry shortly." },
            { status: 502, headers: { "Cache-Control": "no-store" } }
          );
        }
        if (!upstream.ok) {
          return Response.json(
            { error: data?.error?.message || "Weather provider could not return this location." },
            { status: upstream.status === 400 ? 404 : 502, headers: { "Cache-Control": "no-store" } }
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

    return env.ASSETS.fetch(request);
  }
};

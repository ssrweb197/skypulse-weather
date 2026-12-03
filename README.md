# SkyPulse Weather

A responsive English-language weather dashboard powered by WeatherAPI.com and deployed as a Cloudflare Worker with static assets.

## Cloudflare Worker deployment

This repository uses `wrangler.jsonc` and `src/index.js` for the Cloudflare Worker entry point. The `public/` directory is served as static assets. The Worker handles `/api/weather` server-side.

1. Connect this GitHub repository to your Cloudflare Worker project, or deploy with Wrangler.
2. In **Workers & Pages → skypulse-weather → Settings → Variables and Secrets**, add:
   - Name: `WEATHERAPI_KEY`
   - Value: your WeatherAPI.com API key
   - Type: Secret (encrypted)
3. Redeploy the Worker after adding or changing the secret.

Never put the WeatherAPI key in files under `public/` or in browser JavaScript.

## API

The frontend requests `/api/weather?q=Hyderabad`. The Worker in `src/index.js` calls WeatherAPI.com server-side. It currently requests a 3-day forecast, air-quality data and provider alerts. Availability of optional data depends on the WeatherAPI plan and location.

`functions/api/weather.js` is retained as a Cloudflare Pages Function fallback if this repository is deployed as a Pages project instead of a Worker. Keep its behavior aligned with the Worker entry point.

## Local development

Use Wrangler's local development workflow to preview the Worker and static assets. Configure `WEATHERAPI_KEY` as a local secret; do not commit real API keys.

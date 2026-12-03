# SkyPulse Weather

A responsive English-language weather dashboard powered by WeatherAPI.com.

## Cloudflare Worker deployment

This repository is configured as a Cloudflare Worker with static assets:

- Worker entry point: `src/index.js`
- Static website files: `public/`
- Worker configuration: `wrangler.jsonc`
- Weather API endpoint: `/api/weather?q=Hyderabad`

### Configure the API key

In **Cloudflare Dashboard → Workers & Pages → skypulse-weather → Settings → Variables and Secrets**, add:

- **Variable name:** `WEATHERAPI_KEY`
- **Value:** your WeatherAPI.com API key
- **Type:** Secret (encrypted)

Redeploy the Worker after adding or changing the secret. Never place the API key in browser JavaScript, public files, or Git commits.

## Weather data

The Worker calls WeatherAPI.com server-side and requests a 3-day forecast, air-quality data, and provider alerts. Optional data availability depends on your WeatherAPI plan and the selected location.

The `functions/api/weather.js` file is retained as a Cloudflare Pages Function fallback for a Pages deployment. Its API settings are kept aligned with the Worker implementation.

## Local development

Use Wrangler's local development workflow to preview the Worker and static assets. Configure `WEATHERAPI_KEY` as a local secret; do not commit real API keys.

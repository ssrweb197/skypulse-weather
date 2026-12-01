# SkyPulse Weather

A responsive English-language weather dashboard powered by WeatherAPI.com.

## Deploy to Cloudflare Pages

- Framework preset: **None**
- Build command: leave blank
- Build output directory: `public`
- Root directory: leave blank
- Keep the `functions/` directory at the repository root. Cloudflare Pages uses it for the server-side API route.

After the first deployment, open **Workers & Pages → skypulse-weather → Settings → Variables and Secrets** and add:

- Name: `WEATHERAPI_KEY`
- Value: your WeatherAPI.com key
- Type: Secret (encrypted)

Redeploy after adding the secret.

## API

The frontend requests `/api/weather?q=Hyderabad`. The Pages Function in `functions/api/weather.js` calls WeatherAPI.com server-side, so the key is never sent to the browser.

This starter requests a 3-day forecast and does not request paid air-quality or alert data.

## Local preview

Serve the `public/` directory as static files and use the Cloudflare Pages local development workflow to test Pages Functions.

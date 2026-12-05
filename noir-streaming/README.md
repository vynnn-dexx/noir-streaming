# NOIR — Liquid Glass Streaming Hub

React + TypeScript + Vite frontend, designed for Vercel. Base catalog source is fixed to `https://tv13.lk21official.cc/`.

## Features
- Three main pages: Home (watch history), Streaming (catalog/search/type/genre), and reserved Page 3 placeholder.
- Dark red/black liquid-glass responsive UI.
- Browser-generated device ID and local watch history.
- Optional IP-room sync using Vercel Functions + Upstash Redis REST. IP addresses are hashed server-side; raw IP is not returned to the browser.
- Public catalog metadata and poster thumbnails are parsed server-side. The app links to the source page rather than extracting or proxying third-party video streams. Use only media you have permission to play.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
Import this folder into Vercel; framework preset Vite. Build command `npm run build`, output `dist`.

### Persistent cross-device history (optional)
Without a database, history is saved in the browser's localStorage and stays on that browser/device. For cross-device sync among devices on the same public network, create an Upstash Redis database and set these Vercel environment variables:
- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`
- `IP_HASH_SALT` (long random secret)

Redeploy after setting variables. The API groups histories by a one-way hash of the connecting IP. Network changes, carrier NAT, VPN, and shared public IPs can affect grouping; device ID remains local to its browser. Do not use IP as a personal identity.

## Source adapter
Scraper selectors live in `api/_lib/source.ts`. If the source HTML changes, update `parseCards`. Search currently uses the site's `?s=` query convention. No bypassing of access controls is implemented.

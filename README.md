# RCCG City of David Jakarta — Website

A modern, responsive multi-page website for **RCCG City of David Jakarta**, built with plain HTML, CSS, and vanilla JavaScript (no build tools required).

## Pages
- `index.html` — Home (hero with video, global family marquee, watch, next steps, events, give, visit, newsletter)
- `about.html` — Story, mission/vision/values, stats band, leadership, what we believe
- `watch.html` — Live stream hub with countdown to next service + sermon library (mock-first; YouTube API ready)
- `connect.html` — Next steps, small groups, serve teams, "I'm New" form
- `events.html` — Weekly schedule + upcoming events
- `visit.html` — Address, map, what to expect, FAQ accordion
- `give.html` — Generosity hub with auto-rotating scripture verses
- `404.html` — Custom not-found page

## Run locally
Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000

## Live streaming setup (YouTube)
The watch page is wired to detect a live broadcast and embed it automatically. To enable it:

1. Get a **YouTube Data API v3** key from https://console.cloud.google.com (restrict it to your domain).
2. Find your channel ID (YouTube Studio → Settings → Channel → Advanced).
3. Open `assets/script.js` and update the `YOUTUBE_CONFIG`:

```js
const YOUTUBE_CONFIG = {
  apiKey:    'YOUR_KEY_HERE',
  channelId: 'UCxxxxxxxxxxxxxxxxxxxxxx',
  enabled:   true,
};
```

Until then, the page falls back to a countdown + mock sermon cards.

## Tech notes
- Fonts: Inter (body), Playfair Display (headings)
- Header & footer are JS-rendered partials (`renderHeader` / `renderFooter` in `assets/script.js`)
- Animations: scroll progress bar, hero parallax, counter animations, verse rotator, 3D card tilt, reveal-on-scroll — all gated by `prefers-reduced-motion`

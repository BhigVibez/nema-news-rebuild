# NEMA NEWS web dashboard

A React + TypeScript rebuild of the NEWS review dashboard. It is map-first, responsive and written
in clear language. The included data is labelled demo data; no live agency account is configured.

## Run locally

```bash
npm install
npm run dev
```

Build for deployment:

```bash
npm run build
```

The static output is in `dist/`.

## What is included

- Interactive Nigeria state hazard map with clickable states and markers
- Notifications panel and state detail with source, trigger, confidence and review status
- Forecast, water level, humidity and rainfall status for all 36 states + FCT
- Boat hazard and mishap view
- Partner agency send/receive flow, including NEMA, NiMet, NIHSA, NASRDA, NCC and ECOWAS
- Merged agency threshold view with Warning > Watch > Normal precedence
- Conflict reports filtered by area of interest
- Official public resource links
- Mobile UI scaffold in `../nema-news-mobile`

## Connecting a live feed

Set `VITE_NEWS_FEED_URL` to a JSON endpoint that returns the `FeedSnapshot` shape in
`src/types.ts`. If the feed is missing or invalid, the app falls back to labelled demo data and
says so on screen.

```bash
VITE_NEWS_FEED_URL=https://example.org/news-feed.json npm run build
```

Do not commit credentials. The app never ships an agency token.

## Data notice

All bundled hazards, alerts and statuses are demo records for interface review. They are not
operational warnings and must not be used for evacuation or emergency decisions.

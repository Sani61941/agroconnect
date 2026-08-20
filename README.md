# AgroConnect — Frontend Prototype

**Grow Smarter. Sell Better. Move Faster.**

A frontend-only hackathon-ready prototype for an Indian AgriTech platform connecting farmers, wholesale buyers/mandi, and logistics partners — built with React, Vite, Tailwind CSS, React Router, Lucide icons, and Recharts.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's inside

- **Entry flow** — splash screen, 12-language selector, role selection (Farmer / Buyer / Logistics)
- **Auth** — separate login pages per role, OTP flow, multi-step farmer registration, forgot password
- **Farmer app** — dashboard, Sky & Soil weather, crop tracker, AI-powered crop scanner (simulated), KrishiAI chat assistant, MandiMitra market prices + intelligence, AgroMove transport booking + tracking, AgroSahay partner marketplace, notifications, profile & settings
- **Buyer app** — dashboard, searchable/filterable marketplace, crop detail + offer flow, orders, Mandi Control Center, logistics
- **Logistics app** — dashboard, transport requests (accept flow), vehicle listings, booking, live delivery tracking, completed deliveries

All data lives in `src/data/mockData.js` and is served through `src/services/*.js` — async functions that simulate network latency today and are designed to be swapped for real API calls later (each has a `// TODO: replace with real API` marker).

## Design system

Colors, typography, and spacing follow the AgroConnect sunlight-friendly design system: a warm cream base (never pure white), a layered green palette, and earthy mustard/terracotta accents — tuned for outdoor readability on Android phones. See `tailwind.config.js` for the full token set.

## Notes

- This is a **frontend-only prototype** — there is no real backend, database, authentication, AI model, or payment system. Everything is mocked.
- State (language, role, logged-in user, offline toggle, notifications) is held in React Context (`src/hooks/useAppContext.jsx`) and persisted to `localStorage` so refreshing the page keeps your place.
- Only English strings are wired up today; `src/translations/` is structured so Hindi (already stubbed in `hi.js`) and other languages can be completed next.

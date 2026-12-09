# Replacements: app libraries (researched 2026-12-09, research agent)

Repo: ~100 .tsx files, 15 import react-router, 25 test files (logic tests), many React-only deps (Radix/shadcn, vaul, cmdk, sonner, embla, recharts, react-hook-form, react-day-picker). Custom Vite plugins: kuromoji copy, SPA 404 fallback, emit-pages.

- React -> Preact + compat: unclear (volunteers; creator's 2022 profile says Shopify; donors AMP, Airbnb...). Days. SolidJS: no ties found, weeks (rewrite UI). Svelte/Vue: unclear/indirect, weeks-months. Mithril: no ties found, months.
- React Router -> wouter: no ties found, 1-2 days (preactjs/wouter README). Hand-written router: none, 1-3 days. TanStack Router: sponsors Cloudflare/Vercel.
- Vite -> esbuild: no ties found (Evan Wallace personal project), 2-4 days, no HMR. Parcel: unclear (Adobe employee, Vercel sponsor), 1-3 days. Rsbuild: ByteDance, none for Israel R&D but TikTok Tel Aviv sales; 1-3 days.
- Vitest -> node:test: Node/OpenJS sponsors (Microsoft Platinum), 1-2 days. uvu: no ties, inactive. Bun: Anthropic-owned.
- oxlint/ESLint -> Biome: no ties found (volunteer; donors incl. Japanese firms), <1 day. ESLint: sponsors include Vite Ecosystem Fund (Cloudflare) and Shopify.
- TypeScript: keep (no type checker that isn't TypeScript; Flow is Meta).
- Playwright/Chromium -> Firefox -screenshot: unclear (Mozilla co-led round in Everything.me, unconfirmed date), hours, static screenshots only. Selenium/WebdriverIO: sponsors with ties.
- Workbox -> hand-written service worker: none, 1-2 days.
- npm registry: keep; no workable replacement (JSR hosts JSR-native only).

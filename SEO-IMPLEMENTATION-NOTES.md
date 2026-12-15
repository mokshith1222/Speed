# Speed Converter SEO & Accuracy Implementation Notes

## Exact Mathematical Engine (`lib/conversion-engine.ts`)

- Uses exact rational SI definitions to eliminate floating-point truncation drift:
  - `km/h` = `5 / 18` m/s (`1,000 / 3,600`)
  - `mph` = `1397 / 3125` m/s (`1,609.344 / 3,600` = `0.44704`)
  - `knots` = `463 / 900` m/s (`1,852 / 3,600`) — fixes the previous `0.514444` rounding drift on values like `100 knots` and `500 knots`
  - `m/s` = `1 / 1` m/s
- `parseSpeedInput()` strictly validates empty strings, decimals, zero, large values, negative values, and invalid inputs (`"12abc"`, `"0x10"`, `NaN`, `Infinity`).
- All quick answers, worked examples, conversion tables, FAQs, and interactive widget readouts compute from the same `convert()` / `formatConversion()` / `formatFixed()` helpers.

## Search Console & CTR Improvements

- Dedicated pair metadata & educational content (`lib/conversion-content.ts`) across all 12 conversion pages, prioritizing `/speed-converter/kmh-to-mph`, `/speed-converter/mph-to-kmh`, `/speed-converter/knots-to-kmh`, and `/speed-converter/mps-to-kmh`.
- Naturally supports `km/h`, `kmh`, and `kph` terminology without keyword stuffing.
- Includes Search Console quick answers (`32, 150, 250, 30, 18, 20` kph to mph; `10, 20, 30, 45, 60, 70` mph to kph), step-by-step worked examples, mental math shortcuts, practical uses, and pair-specific FAQs.
- Added permanent 308 redirects in `next.config.ts` for common slug aliases (`/speed-converter/kph-to-mph`, `/speed-converter/mph-to-kph`, `/speed-converter/ms-to-kmh`, etc.).

## Technical SEO & UX Fixes

- Fixed TypeScript compile error (`fromLabel`/`toLabel` out of scope) in `app/speed-converter/[slug]/page.tsx`.
- Fixed ESLint `react-hooks/set-state-in-effect` error in `components/ThemeProvider.tsx` using `useSyncExternalStore`.
- Centralized canonical, Open Graph, and Twitter Card metadata (`lib/seo.ts`) + added `app/opengraph-image.tsx` so subpages never inherit root homepage social tags.
- Replaced hardcoded `speedometer.tools` JSON-LD URL in `app/speedometer/page.tsx` with `getBaseUrl()` and synchronized `FAQPage` JSON-LD with visible FAQs.
- Fixed Light Mode and Dark Mode WCAG AA color contrast (`--brand-text`, `--text-tertiary`) and added `app/not-found.tsx`.

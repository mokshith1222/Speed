# AdSense and SEO deployment checklist

This project includes technical SEO, calculator accuracy, content depth, and AdSense-compliance improvements. Search rankings, organic traffic, and AdSense approval are goals and cannot be guaranteed by code changes alone.

## Before deploying

1. Confirm that `https://speed-green.vercel.app` is the intended production hostname (or set `NEXT_PUBLIC_SITE_URL` in Vercel to your exact custom HTTPS origin).
2. Confirm that `mokshithnaik932@gmail.com` is actively monitored and belongs to the site operator. Update `CONTACT_EMAIL` in `lib/site-config.ts` if you use another email address.
3. Never invent an AdSense publisher ID. Leave `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` unset until Google AdSense assigns your real `ca-pub-XXXXXXXXXXXXXXXX` ID. Once assigned, setting `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` automatically enables:
   - The official AdSense `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=...">` tag in `app/layout.tsx`
   - Valid `/ads.txt` output (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`) via `app/ads.txt/route.ts`
4. Before serving personalized or non-personalized ads to visitors in the EEA, UK, or Switzerland, configure a Google-certified Consent Management Platform (CMP) in AdSense or your deployment.
5. Keep ad placement safe: do not place ads adjacent to the GPS speedometer `Start`/`Pause`/`Stop` controls, fullscreen mode, or legal/404 pages.
6. Run `npm install`, `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` before deploying.
7. After deploying, verify `/robots.txt`, `/sitemap.xml`, and `/ads.txt` (returns 404 until `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` is configured) and submit the sitemap in Google Search Console.
8. Inspect `/speed-converter/kmh-to-mph`, `/speed-converter/mph-to-kmh`, `/speed-converter/knots-to-kmh`, `/speed-converter/mps-to-kmh`, and `/speedometer` with Google Search Console URL Inspection and Rich Results / PageSpeed Insights.

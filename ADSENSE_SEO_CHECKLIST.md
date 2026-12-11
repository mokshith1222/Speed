# AdSense and SEO deployment checklist

This project has SEO and content-structure improvements, but these changes do not guarantee AdSense approval or a particular search ranking/traffic level.

## Before deploying

1. Confirm that `https://speed-green.vercel.app` is the intended production hostname. If you connect a custom domain, set `NEXT_PUBLIC_SITE_URL` in Vercel to that exact HTTPS origin.
2. Confirm that `contact@speedometer.tools` is monitored and that the address belongs to the site operator. Update the Contact and Privacy pages if it is not.
3. Check every privacy/cookie statement against the services actually enabled in the deployed build. Do not claim analytics or advertising is active unless its scripts are installed.
4. Test all converter combinations and the GPS speedometer on desktop and mobile.
5. Check `/robots.txt` and `/sitemap.xml` after deployment. Submit the sitemap in Google Search Console.
6. Use Search Console URL Inspection to check canonical selection, crawlability, and indexing for important pages.
7. Run Lighthouse/PageSpeed Insights on the homepage, speedometer, and converter pages. Fix real Core Web Vitals and accessibility issues.
8. Apply to AdSense only after reviewing Google's current programme policies and ensuring the site has useful, original content and clear navigation.
9. Add `ads.txt` only after AdSense provides the exact publisher record. Never guess or invent a publisher ID.
10. If serving ads to visitors in regions requiring consent, configure a Google-certified consent management platform as required by Google's current policy.

## Changes in this update

- Set the canonical fallback origin to the supplied live Vercel URL (`https://speed-green.vercel.app`). Vercel production URL and `NEXT_PUBLIC_SITE_URL` environment overrides remain supported.
- Removed an absolute “No tracking” claim from the homepage privacy feature; the revised wording specifically describes GPS processing.
- Updated privacy and cookie policy language to distinguish optional services from services actually enabled in a deployment.
- Improved conversion-page title and description wording and made the `kph` synonym visible in km/h conversion table headings.
- Made homepage conversion links derive from all conversion pairs, so the homepage exposes all 12 supported pair pages rather than only four.

## Traffic expectations

No code change can guarantee 1,000 organic clicks per day. Monitor Search Console impressions, clicks, CTR, average position, and indexed pages over time. Prioritize genuinely useful pages that satisfy search intent; avoid publishing large sets of near-duplicate pages.

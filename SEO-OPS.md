# SEO release quality gate
Run `node build-content.cjs`, all feature regression tests, and `node seo-test.cjs` before publishing. After the deployment completes, manually run:
```sh
python3 ops/seo-live-audit.py --output /tmp/3in1kitchen-seo.json
```
The audit makes ordinary read-only requests to the site's own sitemap URLs, does not follow redirects, does not log user identifiers, and uses 4 concurrent requests by default. A nonzero exit indicates a technical issue to investigate. It is not a Google index query or visitor report. The output report stays outside the repository/site.

## Baseline and real Google test — 2 January 2027
V28 live baseline: 738 unique sitemap URLs, 738 direct HTTP 200 responses, 738 exact self-canonical tags; 734 pages with complete core Open Graph metadata. 48 recipe language pages had Recipe structured data. robots.txt and sitemap.xml returned HTTP 200 and robots did not block critical routes.

V29 Pages deployment succeeded. The Google Rich Results Test on:
https://the3in1kitchen.com/tarif/domatesli-peynirli-yumurta.html
returned **1 valid Recipe item**, successful crawl, 330 kcal per suggested serving and no critical issue. Thirteen optional issues were reported (e.g. recipe and step videos/images, aggregate rating, cuisine, keywords, step names/links). Do not invent these fields to silence warnings. That is a sample test, not proof that all pages are indexed or eligible. Only 12 dishes currently have a relevant illustrative image (48 language pages). Remaining 288 dishes need recipe-specific imagery before claiming Recipe rich-result eligibility.

During the owner-requested `site:the3in1kitchen.com` search, the first Google results page did not show a URL in the site's domain. The search operator is not exhaustive; actual index coverage must be checked in a verified Google Search Console property. No Analytics tracking tag was found in the published code at that time; historical website sessions and unique visitor totals cannot be derived from this crawl, registered-account totals, or GitHub repository traffic.

## Next release quality gates
- Verify Search Console ownership using authorized Google account; submit sitemap; inspect home, recipe, journal and language sample URLs, monitoring coverage and search clicks/impressions.
- Add appropriate recipe-specific, rights-cleared imagery for remaining recipes, with transparent illustrative labeling. Real motion video only through the approved production workflow.
- Add genuine step anchors/cuisine where useful. No fabricated ratings, author claims, video, or nutrition. Separate source, date, country and query reports from traffic totals.
- If audience measurement is separately approved, implement the chosen privacy-aware configuration and test before enabling. Never count software test crawls as human traffic.

Full V29 post-deploy live verification: **738/738 HTTP 200, 738/738 exact self-canonical, 738/738 complete core Open Graph, 738 unique titles, 738 unique descriptions, no meta noindex, and 648 Recipe JSON-LD pages (48 containing recipe-specific imagery).** A second Google Rich Results Test, https://the3in1kitchen.com/tarif/kabak-peynir.html, confirmed successful crawling but one critical error, specifically missing image; 13 non-critical optional warnings. It is a real technical distinction: ordinary indexability is not Recipe rich-result eligibility. The audit script parser and six representative live URLs, including all four locale paths and a trust page, passed.

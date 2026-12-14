# QA and launch notes

## Verification performed

- All 22 generated pages were parsed: one H1 per page, unique IDs, all relative links/asset references and fragment targets resolved. No missing internal paths were detected.
- Chromium layout and interaction verification was performed on 22 pages at 320, 390, 768 and 1440 CSS pixels (88 viewport/page checks). No horizontal overflow, broken decoded image or uncaught JavaScript error was detected in this test. Browser navigation to local file/HTTP URLs was blocked by the test environment's administration policy; pages were rendered by injecting the exact HTML and inlining local CSS, JS and images into a Chromium test context. This is not a full real-host navigation test. The relative paths were checked separately. No production performance score or cross-browser certification is claimed.
- Verified mobile navigation toggle and Escape dismissal, desktop company menu toggle and Escape dismissal, publisher FAQ expansion, contact draft generation and email link creation, and conditional website-required validation on publisher applications.
- Visually reviewed rendered desktop homepage and Arabic mobile hero. Browser screenshots are in `previews/`.
- Did not send any email, submit any live application, test a real ADM login, or publish the site. Query-string prefill is implemented but was not exercised through real browser navigation. Clipboard behavior depends on browser permissions; manual copy is available.

## Production launch checklist

1. Confirm legal business name, active website ownership, current offices and contact details, official social URLs, publisher acceptance and integration procedures, current commercial/pricing models and current product offerings. The original logo is unchanged. City photographs are screenshot crops and are not verified photos of actual company offices. Confirm media rights and replace crops with original high-resolution files.
2. Confirm ADM is active and obtain the official login URL, current screenshots and approved product copy. Until then, ADM is an explicitly labeled historical archive. Do not link to a guessed product endpoint.
3. Review current service claims, privacy disclosures and historical metrics. The historical 10,000+, 1T+ and 32 are not presented as current metrics. The draft privacy page must be replaced or approved by the owner/legal reviewer after examining real production processing.
4. Add real form endpoints when ready: server-side schema validation, input limits, spam/rate limiting, secure server-held email credentials, safe email headers, delivery monitoring, CSRF controls when relevant, a defined retention policy and accessible success/failure states. Replace the client draft flow only after endpoint tests. Do not claim success before the server confirms it. No analytics or third-party trackers are included; determine consent/notice requirements before adding them.
5. Review old WordPress paths and language slugs with a full crawl, search-console exports and server logs. Preserve existing routes or create 301 mappings. The Arabic route tree is a proposed consistent structure, not a verified old-to-new redirect map. HTML links point to explicit index.html files to support offline navigation; for hosted deployment, normalize them to trailing-slash URLs or configure redirects, then retest. Verify canonicals, hreflang, OG metadata and XML sitemap on the actual host. `noindex,follow` is intentionally applied to all review pages. Remove noindex only after approval, enable sitemap discovery and submit to Search Console. Restrict access to staging; noindex is not a security control.
6. Publish only the public HTML, `ar/`, page directories, `assets/`, and approved robots/sitemap. Do not publish `docs/`, `tools/` or this README. Configure HTTPS, compression, cache headers, CSP and other security headers on the hosting platform.
7. Run a production-host navigation test in Chrome, Safari, Firefox and mobile browsers; keyboard/screen-reader review, automated accessibility test and Lighthouse/Core Web Vitals. Targets: Performance 90+, Accessibility 95+, SEO 95+, LCP <= 2.5s, CLS <= 0.1, INP <= 200ms; targets are not measured results. Test form delivery end-to-end once connected, language switching, 404 handling, and redirects. No WCAG certification is claimed.

## Design decisions

- Modern enterprise AdTech direction: original pink/black/white palette, high-contrast dark hero and technology sections, lighter content surfaces; system-font stack instead of downloadable fonts to keep package fully local.
- Original logo used without redesign; favicon cropped from the brand mark. Existing city photos and historical ADM artwork retained; dated stock backgrounds replaced with original SVG diagrams and conceptual ad-format mockups. No fake company-office or team photography, fabricated testimonials or invented live product screenshots.
- Technology and ADM archive pages added; no separate authentication system or CMS included because the requested deliverable is a static HTML website.
- Draft mode uses the contact data shown in legacy material and intentionally avoids unverified partnerships, guaranteed results, and current metrics.


## Customer-facing editorial review

Public website copy is written for publishers and advertisers. Verify ADM availability/access, pricing options, contact details and office addresses before final launch. First-five-year milestones are historical, not current totals. Obtain legal review of the website privacy notice and the company's advertising-service privacy policy before production. Forms prepare email for the visitor to send, not automatic server submission. Dashboard graphics are illustrative examples, not actual live product screenshots.

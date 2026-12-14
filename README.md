# Matched Target — HTML website redesign

A standalone bilingual corporate marketing website based on the supplied legacy website, screenshots and original brand logo. This is a complete front-end implementation for review, not a live deployment or the ADM application itself.

## Open the website

1. Extract the entire ZIP into one directory; keep the folder structure unchanged.
2. Open `index.html` in Chrome, Edge, Firefox or another modern browser. The links use relative paths to explicit `index.html` files. The Arabic version is at `ar/index.html`.
3. Recommended alternative: run `python -m http.server 8000` from the extracted `matched-website` directory, and visit `http://localhost:8000/`. This is a local development server only.

No npm install, build command, remote font, CDN, external JavaScript or API key is required. The HTML, CSS and JavaScript are included. Browser security settings may block file URLs, in which case use the local HTTP server.

## Pages (11 per language; 22 HTML pages)

| Page | English folder | Arabic folder |
|---|---|---|
| Home | `/` | `/ar/` |
| Publishers | `/publishers/` | `/ar/publishers/` |
| Advertisers | `/advertisers/` | `/ar/advertisers/` |
| Technology | `/technology/` | `/ar/technology/` |
| About | `/about-us-matched/` | `/ar/about-us-matched/` |
| Contact | `/contact-us/` | `/ar/contact-us/` |
| Publisher application | `/sign-up/` | `/ar/sign-up/` |
| Press | `/press-release/` | `/ar/press-release/` |
| ADM launch article | `/press/adm-matcheds-new-solution-for-its-customers-is-here/` | `/ar/press/adm-matcheds-new-solution-for-its-customers-is-here/` |
| Privacy draft | `/privacy-policy/` | `/ar/privacy-policy/` |
| ADM archive | `/adm-platform/` | `/ar/adm-platform/` |

## Project structure

- `index.html`, page directories and `ar/`: directly editable HTML pages.
- `assets/css/site.css`: shared design system, responsive layout, RTL, accessibility and motion preferences.
- `assets/js/site.js`: navigation, draft forms, conditional validation, clipboard, back-to-top and dynamic footer year.
- `assets/images/`: original transparent logo, original-logo-derived favicon, and screenshot crops of city photographs and ADM launch artwork.
- Illustrations: original inline SVG diagrams and ad-format mockups inside the HTML; not screenshots of current ADM. No fabricated live reporting data.
- `tools/build_pages.py`: optional dependency-free Python 3.12+ generator for shared components and bilingual content. Run from any directory with `python tools/build_pages.py`; it rewrites all 22 HTML pages. If editing HTML directly, do not run the generator afterward unless changes were also made there.
- `docs/legacy-reference/`: the original eight full-page screenshots and site URL supplied in the brief.
- `docs/previews/`: browser-rendered homepage screenshots, desktop and Arabic mobile.
- `docs/ASSET-SOURCES.txt`: asset provenance and image-quality notes.
- `docs/QA-AND-LAUNCH.md`: tests, known limitations and production checklist.
- `sitemap.xml`, `robots.txt`: proposed search-engine migration files; not an active migration.

## Forms: important

The contact and publisher application forms validate fields in the browser and prepare a message locally. The user can open a mail application or copy the prepared message. There is no backend, no automatic submission, no database, no authentication, no email delivery confirmation, and no user data persistence. The user must send the email themselves. The `info@matched.se` address is drawn from the legacy materials; confirm it before use. Do not embed SMTP credentials or private API keys in JavaScript.

## Before deployment

The package is a pre-launch review version. Every page has `noindex,follow`. The privacy page is an explicit technical draft. The current ADM status, operating statistics, contact information and imagery rights require owner verification. The historic statistics and product launch are identified as such. Confirm actual existing English/Arabic URLs and arrange redirects; replace low-resolution photo crops with original media-library files. See `docs/QA-AND-LAUNCH.md`.

---

# تعليمات التشغيل بالعربية

فك ضغط الملف بالكامل ثم افتح `index.html` في المتصفح، أو شغّل `python -m http.server 8000` من مجلد الموقع وافتح `http://localhost:8000/`. النسخة العربية موجودة في `ar/index.html`. لا تحتاج إلى تثبيت npm أو تشغيل عملية Build؛ جميع الملفات موجودة محلياً.

تتضمن الحزمة 11 صفحة لكل لغة، مع التصميم المتجاوب ودعم RTL واللوغو الأصلي وصور المدن وإعلان ADM والرسومات التقنية الجديدة. ملفات CSS وJavaScript مشتركة بين جميع الصفحات. توجد لقطات الموقع القديم ومعاينات التصميم الجديد داخل `docs/`.

**تنبيه:** النماذج تعمل بإعداد مسودة بريد إلكتروني، ولا ترسل الطلب تلقائياً ولا تنشئ حساباً. الربط الحقيقي مع Backend والبريد أو ADM يحتاج إلى إعداد منفصل. بيانات الشركة التاريخية وسياسة الخصوصية بحاجة إلى اعتماد قبل النشر. تم تفعيل `noindex` على النسخة الحالية لمنع فهرسة نسخة المراجعة عند استضافتها؛ لا تنشرها للعامة قبل مراجعة قائمة الإطلاق.

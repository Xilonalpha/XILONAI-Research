# XILONAI Research v0.4 — International research portal

Independent research portfolio by Călin Zagor (XilonDev). Static, free-first, multilingual, and designed for reproducible experiments. The international portal defaults to English; Romanian and Italian are available. The original Romanian portal remains accessible at `#/classic`.

## Features

- Six public project presentations, source links, collaboration proposals and a public issue template. No payment account or sponsor integration is configured.
- Experimental laboratory at `#/lab`: exact iterative-deepening search of increasing addition chains for targets 2–255, run in a cancellable Web Worker, with comparisons against binary construction and CSV, JSON, PDF and LaTeX export. JSON includes a SHA-256 digest of the serialized report data.
- Certificate workbench at `#/certificates`: checks actual earlier-operand witnesses for strictly increasing chains, binary construction up to 256-bit targets, and vertex covers and matchings of concrete finite graphs. Equality of valid cover and matching sizes certifies minimum cardinality cover for that graph; a chain witness alone is not a minimality proof. No Lean compilation or general conjecture verification.
- Research references: ORCID checksum and DOI lexical checks, resolver links and Zenodo entry point. These checks do not establish identity ownership, DOI existence, publication, or scholarly validity.
- The original portal retains mathematics calculators and monograph, project atlas, local document library, video generation (deterministic scenes, not generative AI), installable PWA and offline functionality. The original library stores documents locally in IndexedDB without encryption: keep original copies and avoid highly sensitive content on shared browser profiles.
- Static metadata, sitemap, robots.txt and bilingual/trilingual navigation. Search indexing and incoming collaboration are not guaranteed.

No commercial AI API, Gemini key, paid server, Firebase, subscription, analytics or external font request is required. Public source does not contain private manuscripts or editorial correspondence.

## Run locally

Node.js 22+:

    npm ci --no-audit --no-fund
    npm test
    npm run lint
    npm run build
    npm run dev

To serve the compiled site on Android/Termux with Python:

    python -m http.server 8080 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8080/ rather than using file://. PWA offline support is available after a complete visit and caching on localhost or HTTPS. Actual installation varies by browser.

## Deployment

The public GitHub Pages site uses the default github.io address. The Pages workflow builds only static output on pushes to main or manual dispatch. No custom domain or paid option is required within GitHub's free hosting limits.

## Validation

- TypeScript lint and Vite production build.
- Eight Node tests covering exact-search range, witness validity, binary construction, graph cover/matching verification, reference syntax and exports.
- Actual headless Chromium smoke test with a 390x844 viewport, languages EN/IT/RO, 254 results, four downloads, certificate cases, references, collaboration links, legacy route and offline calculation; no external requests or JS errors in the tested flows.
- PDF parsed independently: six pages for the full-range experiment, including the final target 255. LaTeX was emitted and structure-tested, not compiled here.
- Browser tests: install Playwright separately; serve dist under http://127.0.0.1:8765/research/ (or configure an equivalent local server). Run `node qa/international-smoke.cjs` and `node qa/browser-smoke.cjs`; optionally set CHROMIUM_PATH.
- No physical Android installation test or full dependency security audit. Exports and original classic tools use their established language formats. No claim of independent academic review or verified scientific discovery.

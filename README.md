# XILONAI Research v0.3 — ULTIMATE FREE

Portal științific static cumulativ: AI Studio (versiunea 2) + XILONAI Research v0.2.
Nu folosește API comercial, cheie Gemini, server Express activ, Firebase, abonament ori fonturi externe. Ediție publică: detaliile editoriale, manuscrisele și corespondența sunt omise. GitHub Actions generează dist/.

## Funcții
- Monografia și calculatoarele originale, cu explicații actualizate după selecția vârfurilor grafului.
- Atlas de proiecte RO/EN/IT (numai atlasul; restul interfeței este în română).
- Laborator IDDFS 2–255, Web Worker, anulare, CSV.
- Bibliotecă locală IndexedDB, import/descarcă/șterge și căutare după metadate; nu extrage text PDF, nu execută Lean și nu validează științific documentele. Datele nu sunt criptate; orice script de aceeași origine poate accesa stocarea, iar curățarea browserului poate șterge documentele. Păstrează copii originale.
- Studio video determinist: grafuri, lanțuri, imagini animate; 16:9 / 9:16; 6, 8, 15 secunde; exportul video este WebM ori MP4 după browser. Nu este AI generativă.
- Manifest PWA și service worker cu cache de versiune. După prima vizită completă prin HTTPS sau localhost, aplicația poate funcționa offline. Instalarea efectivă pe diverse dispozitive depinde de browser.

## Local, fără instalare npm
După npm ci și npm run build, directorul dist este compilat. Dacă ai Python 3, deschide un terminal în rădăcina proiectului și rulează:
    python -m http.server 8080 --bind 127.0.0.1 --directory dist
Deschide http://127.0.0.1:8080/ în browser. Nu deschide direct index.html cu file://.

## Dezvoltare
Node.js 22+:
    npm ci --no-audit --no-fund
    npm test
    npm run lint
    npm run build
    npm run dev
Dependențele sunt blocate în package-lock.json. Nu s-a efectuat un audit complet al vulnerabilităților.

## Găzduire fără abonament în limitele gratuite
După verificarea materialelor academice, creează un depozit public nou pe GitHub.
Nu publica directorul legacy sau documente/corespondență privată. GitHub Pages: Settings → Pages → GitHub Actions, apoi rulează manual workflow-ul Build and publish research portal. Domeniul github.io este suficient. Nu activa servicii cu plată. Workflow-ul publică numai buildul static.
Alternativ: orice gazdă statică gratuită care acceptă HTTPS.

## Validare executată
- npm ci echivalent prin npm install cu generarea lockfile; lint TypeScript și build Vite trecute.
- 3 teste Node trecute: 254 ținte, validitatea lanțurilor, limite de lungime, două minime cunoscute, export CSV, respingerea intervalelor invalide.
- Chromium headless, viewport 390×844, deploy simulat la /research/: atlas EN/IT, absența overflow-ului orizontal, 254 rezultate prin Worker, export CSV, import/persistență/căutare document, export video vertical real, reload offline și calcul offline. Nicio cerere externă sau eroare JS în scenariul testat.
- Scriptul QA este în qa/browser-smoke.cjs (necesită Playwright și Chromium separat; eventual CHROMIUM_PATH). Servește dist la http://127.0.0.1:8765/research/ și execută scriptul. Scriptul a rulat efectiv cu o distribuție Chromium disponibilă în mediul de test.
- Android fizic și instalarea PWA din meniul browserului nu au fost testate.
- Testele nu sunt certificat independent de optimalitate generală sau validare editorială.

## Limite și confidențialitate
Afirmațiile academice sunt preluate din proiectul original. Nu am verificat aici documentele, autorii, statutul editorial sau dreptul de a publica materiale ale colaboratorilor. Revizuiește-le înainte de publicare. Nu sunt incluse manuscrise reale sau certificate Lean nepublicate. Atlasul nu prezintă Urquhart în lipsa surselor verificate.
Codul AI Studio cu Gemini este conservat ca text inactiv în legacy/ (ignorat de Git); nu este inclus în build.

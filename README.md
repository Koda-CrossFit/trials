# Trial Member Best Practices

One simple page for Koda CrossFit Iron View coaches: what to do before, during and after a trial member's class.
Live at https://koda-crossfit.github.io/trials/ (GitHub Pages, `main` branch; a push goes live in about a minute).

- Wording: `src/content.js` is the only place to edit. It feeds both the web page and the one-page PDF.
- Rebuild: `node src/build.js` (needs puppeteer; it writes `index.html`, the PDF, `preview.png` and `icon.png`,
  and says whether the PDF still fits on one page). Then commit and push.
- The page is public but asks search engines to skip it. Keep member names and gym numbers off it.

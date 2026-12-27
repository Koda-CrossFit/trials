// Usage: node src/build.js
// Turns src/content.js into: index.html (the web page), Trial-Member-Best-Practices.pdf (one letter page),
// preview.png (the picture shown when the link is shared) and icon.png. Prints FITS or DOES NOT FIT for the PDF.
// Look: the Koda Care Best Practices card (white page, navy + gold, thin navy rules, text-only KODA lockup).
// The PDF uses only plain boxes and text, because some PDF viewers drop CSS masks and gradients.
const fs = require('fs');
const path = require('path');
const puppeteer = require('../../hyrox_pdf/node_modules/puppeteer');
const c = require('./content.js');

const ROOT = path.join(__dirname, '..');
const PDF = 'Trial-Member-Best-Practices.pdf';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const say = s => esc(s).replace(/"([^"]*)"/g, '<q>$1</q>');
const NAME = 'Trial Member Best Practices';

let n = 0;
const phases = c.phases.map(p => ({ label: p.label, start: n + 1, items: p.items.map(([h, d]) => ({ n: ++n, h, d })) }));

const vars = `:root { --navy:#14233C; --box:#101C30; --line:#2A3A55; --gold:#C6A14C; --gold-lt:#E7CB87; --gold-ink:#7D5F17;
  --ink:#17243A; --text:#37455C; --soft:#DDE4ED; --tint:#F3F5F8; }
* { box-sizing: border-box; margin: 0; padding: 0; }
q { quotes: "\\201C" "\\201D"; }`;

// ── The one-page PDF ──
const print = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${NAME}</title><style>
@page { size: 8.5in 11in; margin: 0; }
${vars}
html, body { width: 816px; height: 1056px; background: #fff; }
body { font-family: "Segoe UI", Calibri, Arial, sans-serif; color: var(--ink); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 816px; height: 1056px; padding: 26px 36px 26px; display: flex; flex-direction: column; overflow: hidden; }
.rule { width: 452px; height: 1.5px; background: var(--navy); margin: 0 auto; flex: none; }
.eyebrow { text-align: center; font-size: 12px; line-height: 16px; font-weight: 600; letter-spacing: .34em; margin: 11px -.34em 0 0; color: #475369; }
h1 { text-align: center; color: var(--box); margin-top: 7px; }
h1 b { display: inline-block; background: var(--gold); font-size: 41px; line-height: 46px; font-weight: 700; letter-spacing: .045em; padding: 4px 25px 8px 27px; }
h1 span { display: block; font-size: 31px; line-height: 36px; font-weight: 300; letter-spacing: .075em; margin: 3px -.075em 0 0; }
.goal { text-align: center; font-size: 16px; line-height: 22px; font-weight: 600; color: var(--navy); margin-top: 5px; }
.phase { display: grid; grid-template-columns: 74px 1fr; margin-top: 8px; flex: none; }
.goal + .phase { margin-top: 11px; }
.tag { background: var(--gold); color: var(--box); display: flex; flex-direction: column; justify-content: center; text-align: center; font-size: 13.5px; line-height: 19px; font-weight: 700; letter-spacing: .1em; }
.tag i { font-style: normal; margin-right: -.1em; }
ol { list-style: none; background: var(--box); padding: 3px 8px 4px 14px; }
li { display: grid; grid-template-columns: 32px 301px 1fr; column-gap: 0; align-items: center; padding: 6px 0 7px; }
li + li { border-top: 1px solid var(--line); }
li i { font-style: normal; font-size: 21.5px; line-height: 28px; font-weight: 700; color: var(--gold); }
li b { font-size: 21.5px; line-height: 28px; font-weight: 700; letter-spacing: -.01em; color: #fff; }
li span { font-size: 13.8px; line-height: 18px; color: var(--soft); text-wrap: balance; }
li q { color: var(--gold-lt); }
.notes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; flex: none; }
.note { background: var(--tint); border-left: 4px solid var(--gold); padding: 8px 14px 10px; }
.note b { display: block; font-size: 18px; line-height: 24px; color: var(--navy); }
.note span { display: block; font-size: 13.3px; line-height: 17.6px; color: var(--text); margin-top: 1px; text-wrap: balance; }
.note q { color: var(--gold-ink); font-weight: 600; }
.why { margin-top: 12px; flex: none; }
.why h2 { display: flex; align-items: center; gap: 12px; font-size: 11.5px; line-height: 15px; font-weight: 700; letter-spacing: .3em; color: var(--gold-ink); }
.why h2::before, .why h2::after { content: ""; flex: 1; height: 1px; background: #CDD4DE; }
.why div { display: grid; grid-template-columns: 246px 276px 1fr; column-gap: 16px; margin-top: 5px; }
.why b { display: block; font-size: 16.5px; line-height: 22px; color: var(--navy); white-space: nowrap; }
.why span { display: block; font-size: 12.8px; line-height: 17px; color: var(--text); margin-top: 1px; text-wrap: balance; }
footer { margin-top: auto; flex: none; text-align: center; }
footer .rule { width: 452px; }
footer b { display: block; font-size: 15px; line-height: 18px; letter-spacing: .3em; margin: 9px -.3em 0 0; color: var(--navy); }
footer span { display: block; font-size: 9px; line-height: 13px; letter-spacing: .36em; margin-right: -.36em; color: #5D697C; }
</style></head><body><div class="page">
<div class="rule"></div>
<p class="eyebrow">${esc(c.eyebrow)}</p>
<h1><b>${esc(c.title[0])}</b><span>${esc(c.title[1])}</span></h1>
<p class="goal">${esc(c.goal)}</p>
${phases.map(p => `<section class="phase"><div class="tag">${p.label.map(x => `<i>${esc(x)}</i>`).join('')}</div><ol>${p.items.map(x => `<li><i>${x.n}</i><b>${esc(x.h)}</b><span>${say(x.d.replace(/\n/g, ' '))}</span></li>`).join('')}</ol></section>`).join('\n')}
<section class="notes">${c.notes.map(([h, d]) => `<div class="note"><b>${esc(h)}</b><span>${say(d)}</span></div>`).join('')}</section>
<section class="why"><h2>${esc(c.whyTitle)}</h2><div>${c.why.map(([h, d]) => `<p><b>${esc(h)}</b><span>${say(d)}</span></p>`).join('')}</div></section>
<footer><div class="rule"></div><b>KODA</b><span>CROSSFIT IRON VIEW</span></footer>
</div></body></html>`;

// ── The web page (made for a phone first: coaches open it from the 2-hour text) ──
const web = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${NAME} | Koda CrossFit Iron View</title>
<meta name="description" content="${esc(c.goal)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#101C30">
<meta property="og:title" content="${NAME}">
<meta property="og:description" content="${esc(c.goal)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${c.url}">
<meta property="og:image" content="${c.url}preview.png">
<link rel="icon" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">
<style>
${vars}
html { -webkit-text-size-adjust: 100%; }
body { background: #fff; color: var(--ink); font: 16px/1.45 "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif; }
main { max-width: 640px; margin: 0 auto; padding: 26px 12px 34px; }
header { text-align: center; }
.eyebrow { font-size: 12px; font-weight: 600; letter-spacing: .28em; margin-right: -.28em; color: #475369; }
h1 { color: var(--box); margin-top: 10px; }
h1 b { display: inline-block; background: var(--gold); font-size: clamp(31px, 9.6vw, 50px); line-height: 1.15; font-weight: 700; letter-spacing: .03em; padding: .1em .5em .16em; white-space: nowrap; }
h1 span { display: block; font-size: clamp(25px, 7.7vw, 40px); line-height: 1.2; font-weight: 300; letter-spacing: .06em; margin: 5px -.06em 0 0; white-space: nowrap; }
.goal { font-size: 17px; font-weight: 600; color: var(--navy); margin-top: 8px; text-wrap: balance; }
section { margin-top: 18px; }
.phase h2 { background: var(--gold); color: var(--box); font-size: 16px; line-height: 1.3; font-weight: 700; letter-spacing: .17em; padding: 9px 14px 10px; }
/* --t: the step titles, as big as they can be with the longest one ("Tell them we want them here") still on one line */
ol { --t: clamp(20px, calc((100vw - 52px) / 15), 28px); list-style: none; background: var(--box); padding: 4px 14px 6px; }
li { display: grid; grid-template-columns: calc(var(--t) * 1.5) 1fr; padding: 13px 0 15px; }
li + li { border-top: 1px solid var(--line); }
li i { font-style: normal; font-size: var(--t); line-height: 1.25; font-weight: 700; letter-spacing: -.012em; color: var(--gold); }
li b { display: block; font-size: var(--t); line-height: 1.25; letter-spacing: -.012em; color: #fff; text-wrap: balance; }
li b + span { margin-top: 3px; }
li span { display: block; color: var(--soft); text-wrap: balance; }
li q { color: var(--gold-lt); }
.note { background: var(--tint); border-left: 4px solid var(--gold); padding: 12px 16px 14px; margin-top: 12px; }
.note h2, .why h3 { font-size: clamp(19px, calc((100vw - 26px) / 17.1), 22px); line-height: 1.3; color: var(--navy); }
.note p, .why p { color: var(--text); margin-top: 1px; text-wrap: pretty; }
.note q { color: var(--gold-ink); font-weight: 600; }
.why h2 { font-size: 13px; font-weight: 700; letter-spacing: .26em; color: var(--gold-ink); text-align: center; margin-top: 26px; }
.why div { margin-top: 12px; }
footer { margin-top: 26px; text-align: center; border-top: 1.5px solid var(--navy); padding-top: 18px; }
.pdf { display: inline-block; color: var(--navy); font-weight: 600; padding: 11px 20px 12px; border: 1.5px solid var(--navy); text-decoration: none; }
.pdf:hover, .pdf:focus-visible { background: var(--navy); color: #fff; }
.close { font-weight: 600; color: var(--navy); margin-top: 20px; }
.lock { margin-top: 14px; }
.lock b { display: block; font-size: 17px; letter-spacing: .3em; margin-right: -.3em; color: var(--navy); }
.lock span { display: block; font-size: 10.5px; letter-spacing: .32em; margin-right: -.32em; color: #5D697C; }
@media (min-width: 600px) { main { padding-top: 40px; } .notes { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } .note { margin-top: 0; } }
</style>
</head>
<body>
<main>
<header>
<p class="eyebrow">${esc(c.eyebrow)}</p>
<h1><b>${esc(c.title[0])}</b> <span>${esc(c.title[1])}</span></h1>
<p class="goal">${esc(c.goal)}</p>
</header>
${phases.map(p => `<section class="phase">
<h2>${esc(p.label.join(' '))}</h2>
<ol start="${p.start}">
${p.items.map(x => `<li><i>${x.n}</i><div><b>${esc(x.h)}</b>${x.d.split('\n').map(t => `<span>${say(t)}</span>`).join('')}</div></li>`).join('\n')}
</ol>
</section>`).join('\n')}
<section class="notes">
${c.notes.map(([h, d]) => `<div class="note"><h2>${esc(h)}</h2><p>${say(d)}</p></div>`).join('\n')}
</section>
<section class="why">
<h2>${esc(c.whyTitle)}</h2>
${c.why.map(([h, d]) => `<div><h3>${esc(h)}</h3><p>${say(d)}</p></div>`).join('\n')}
</section>
<footer>
<a class="pdf" href="${PDF}">Print the one-page PDF</a>
<p class="close">${esc(c.close)}</p>
<p class="lock"><b>KODA</b><span>CROSSFIT IRON VIEW</span></p>
</footer>
</main>
</body>
</html>
`;

// ── Link preview picture + icon ──
const card = `<!doctype html><meta charset="utf-8"><style>${vars}
body { width: 1200px; height: 630px; background: #fff; font-family: "Segoe UI", Arial, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.r { width: 660px; height: 3px; background: var(--navy); } p { font-size: 26px; font-weight: 600; letter-spacing: .3em; margin: 38px -.3em 22px 0; color: #475369; }
b { background: var(--gold); color: var(--box); font-size: 104px; line-height: 1.12; letter-spacing: .04em; padding: 8px 56px 20px 60px; } span { font-size: 80px; font-weight: 300; letter-spacing: .07em; margin: 10px -.07em 34px 0; color: var(--box); }
</style><div class="r"></div><p>${esc(c.eyebrow)}</p><b>${esc(c.title[0])}</b><span>${esc(c.title[1])}</span><div class="r"></div>`;
const icon = `<!doctype html><style>body { margin: 0; width: 180px; height: 180px; background: #101C30; display: flex; align-items: center; justify-content: center; } img { width: 132px; filter: brightness(0) invert(1); }</style><img src="data:image/png;base64,${fs.readFileSync(path.join(__dirname, 'koda-kx-mark.png')).toString('base64')}">`;

(async () => {
  fs.writeFileSync(path.join(ROOT, 'index.html'), web);
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const shot = async (html, w, h, file) => {
    const pg = await browser.newPage();
    await pg.setViewport({ width: w, height: h });
    await pg.setContent(html, { waitUntil: 'load' });
    await pg.screenshot({ path: path.join(ROOT, file) });
    await pg.close();
  };
  await Promise.all([shot(card, 1200, 630, 'preview.png'), shot(icon, 180, 180, 'icon.png')]);

  const pg = await browser.newPage();
  await pg.setViewport({ width: 816, height: 1056, deviceScaleFactor: 2 });
  await pg.setContent(print, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  const m = await pg.evaluate(() => {
    const box = s => document.querySelector(s).getBoundingClientRect();
    const lines = (s, lh) => [...document.querySelectorAll(s)].map(e => Math.round(e.getBoundingClientRect().height / lh)).join('');
    return { room: Math.round(box('footer').top - box('.why').bottom), footer: Math.round(box('footer').bottom),
      over: [...document.querySelectorAll('.page *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > 786 || r.left < 35; }).length,
      heads: lines('li b', 28), details: lines('li span', 18), notes: lines('.note span', 17.6), why: lines('.why span', 17) };
  });
  const pdf = Buffer.from(await pg.pdf({ width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true }));
  fs.writeFileSync(path.join(ROOT, PDF), pdf);
  await browser.close();
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  const fits = pages === 1 && m.room >= 8 && m.footer <= 1032 && !m.over;
  console.log((fits ? 'FITS' : 'DOES NOT FIT') + ' | pages ' + pages + ' | ' + JSON.stringify(m) + ' | ' + Math.round(pdf.length / 1024) + ' KB');
  if (!fits) process.exit(1);
})().catch(e => { console.log('FAILED:', e.message); process.exit(1); });

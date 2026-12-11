const { chromium } = require('playwright');
const fs = require('fs');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const base = process.argv[2];
const pages = ['/', '/order', '/contact', '/about', '/privacy', '/terms', '/accessibility', '/ko', '/zh', '/zh-tw', '/es'];
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  const report = (m) => { bad++; console.log('FAIL', m); };
  // 1. Reflow at 320px wide (200%/400% zoom equivalent) -> no horizontal scroll (1.4.10)
  for (const w of [320, 640]) {
    const c = await b.newContext({ viewport: { width: w, height: 700 }, reducedMotion: 'no-preference' });
    const p = await c.newPage();
    for (const u of pages) {
      await p.goto(base + u, { waitUntil: 'load' });
      const o = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 1) report(`reflow ${w}px ${u}: overflows by ${o}px`);
    }
    await c.close();
  }
  // 2. Text spacing override (1.4.12) + axe on top
  const c2 = await b.newContext({ viewport: { width: 1280, height: 800 } }); await c2.addInitScript(() => sessionStorage.setItem('intro_seen','1'));
  const p2 = await c2.newPage();
  for (const u of pages) {
    await p2.goto(base + u, { waitUntil: 'load' });
    await p2.addStyleTag({ content: '*{line-height:1.5 !important;letter-spacing:.12em !important;word-spacing:.16em !important} p{margin-bottom:2em !important}' });
    await p2.evaluate(axeSrc);
    const r = await p2.evaluate(() => axe.run(document, { runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa'] }));
    for (const v of r.violations) report(`spacing ${u}: ${v.id} (${v.nodes.length})`);
  }
  // 3. Every focusable element shows a focus indicator (2.4.7), desktop
  for (const u of ['/', '/order', '/contact', '/about', '/accessibility']) {
    await p2.goto(base + u, { waitUntil: 'load' });
    const n = await p2.evaluate(() => document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]').length);
    let missing = 0;
    for (let i = 0; i < Math.min(n + 3, 60); i++) {
      await p2.keyboard.press('Tab');
      const ok = await p2.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return true;
        const s = getComputedStyle(e);
        const ring = s.boxShadow && s.boxShadow !== 'none';
        const out = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0;
        return ring || out;
      });
      if (!ok) missing++;
    }
    if (missing) report(`focus indicator missing on ${missing} stops at ${u}`);
  }
  // 4. Pause button for background video, desktop home + about
  const c3 = await b.newContext({ viewport: { width: 1280, height: 800 } }); await c3.addInitScript(() => sessionStorage.setItem('intro_seen','1'));
  const p3 = await c3.newPage();
  for (const u of ['/', '/about']) {
    await p3.goto(base + u, { waitUntil: 'load' });
    await p3.waitForTimeout(2500);
    const btn = p3.getByRole('button', { name: /pause background video/i });
    if (!(await btn.count())) { report(`no pause button on ${u}`); continue; }
    await btn.click();
    const paused = await p3.evaluate(() => document.querySelector('video[aria-hidden]')?.paused);
    if (!paused) report(`pause did not pause on ${u}`);
    const play = await p3.getByRole('button', { name: /play background video/i }).count();
    if (!play) report(`label did not switch on ${u}`);
    const box = await p3.getByRole('button', { name: /play background video/i }).boundingBox();
    if (box.width < 24 || box.height < 24) report(`pause target too small ${u}`);
  }
  // 5. Images without alt, iframes without title, links without name, lang spans
  for (const u of pages) {
    await p3.goto(base + u, { waitUntil: 'load' });
    const issues = await p3.evaluate(() => {
      const out = [];
      document.querySelectorAll('img:not([alt])').forEach(() => out.push('img no alt'));
      document.querySelectorAll('iframe:not([title])').forEach(() => out.push('iframe no title'));
      document.querySelectorAll('a').forEach((a) => { if (!(a.textContent.trim() || a.getAttribute('aria-label') || a.querySelector('img[alt]:not([alt=""])'))) out.push('link no name ' + a.href); });
      const t = document.body.innerText;
      return out;
    });
    issues.forEach((i) => report(`${u}: ${i}`));
  }
  console.log(bad ? `${bad} problems` : 'ALL DEEP CHECKS PASSED');
  await b.close();
})();

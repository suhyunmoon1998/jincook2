const { chromium } = require('playwright');
const axePath = '/tmp/claude-0/-home-claude/ed2c54b6-e4b8-56cf-ae0b-e3733bceb869/scratchpad/ax/node_modules/axe-core/axe.min.js';
const base = process.argv[2];
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'];
async function axeNow(p, label) {
  await p.addScriptTag({ path: axePath }).catch(()=>{});
  const r = await p.evaluate(async (tags) => await axe.run(document, { runOnly: { type: 'tag', values: tags } }), tags);
  console.log(`${label}: ${r.violations.length ? r.violations.map(v => `[${v.impact}] ${v.id} (${v.nodes.length}) ${v.nodes[0].target.join(' ')}`).join(' ; ') : 'no violations'}`);
}
(async () => {
  const b = await chromium.launch();
  // Mobile menu + a11y panel
  let ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  let p = await ctx.newPage();
  await p.addInitScript(() => sessionStorage.setItem('intro_seen','1'));
  await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(1200);
  await p.getByRole('button', { name: 'Toggle menu' }).click(); await p.waitForTimeout(400);
  console.log('menu aria-expanded:', await p.getByRole('button', { name: 'Toggle menu' }).getAttribute('aria-expanded'));
  await axeNow(p, 'mobile menu open');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  console.log('Esc closes menu:', await p.getByRole('button', { name: 'Toggle menu' }).getAttribute('aria-expanded') === 'false');
  await p.getByRole('button', { name: 'Accessibility options' }).click(); await p.waitForTimeout(400);
  await axeNow(p, 'a11y panel open (mobile)');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  console.log('Esc closes a11y panel:', await p.getByRole('dialog', { name: 'Accessibility options' }).count() === 0);
  await ctx.close();
  // Popup after 15s, desktop
  ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  p = await ctx.newPage();
  await p.addInitScript(() => sessionStorage.setItem('intro_seen','1'));
  await p.goto(base + '/about', { waitUntil: 'load' });
  await p.getByRole('button', { name: 'Accessibility options' }).focus();
  await p.waitForTimeout(16500);
  const active = await p.evaluate(() => document.activeElement && (document.activeElement.getAttribute('aria-label') || document.activeElement.tagName));
  console.log('popup visible:', await p.getByRole('dialog', { name: 'Order options' }).count() === 1, '| focus was moved to:', active);
  await axeNow(p, 'popup open');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  console.log('Esc closes popup:', await p.getByRole('dialog', { name: 'Order options' }).count() === 0);
  await ctx.close();
  // Keyboard tab order + visible focus on home
  ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  p = await ctx.newPage();
  await p.addInitScript(() => sessionStorage.setItem('intro_seen','1'));
  await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(1000);
  const seq = [];
  for (let i = 0; i < 14; i++) {
    await p.keyboard.press('Tab');
    seq.push(await p.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); const vis = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none'; return `${(e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0,28)}${vis ? '' : ' [NO FOCUS STYLE]'}`; }));
  }
  console.log('tab order:', seq.join(' > '));
  await b.close();
})();

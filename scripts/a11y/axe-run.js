const { chromium } = require('playwright');
const fs = require('fs');
const axePath = require.resolve('/tmp/claude-0/-home-claude/ed2c54b6-e4b8-56cf-ae0b-e3733bceb869/scratchpad/ax/node_modules/axe-core/axe.min.js');
const base = process.argv[2];
const pages = ['/', '/order', '/contact', '/about', '/privacy', '/terms', '/ko', '/zh', '/zh-tw', '/es'].concat(process.argv[3] ? process.argv[3].split(',') : []);
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'];
(async () => {
  const b = await chromium.launch();
  const out = {};
  for (const [vn, vp] of [['desktop',{width:1280,height:800}],['mobile',{width:390,height:844}]]) {
    for (const path of pages) {
      const ctx = await b.newContext({ viewport: vp });
      const p = await ctx.newPage();
      await p.addInitScript(() => { try { sessionStorage.setItem('intro_seen','1'); } catch(e){} });
      await p.goto(base + path, { waitUntil: 'load' });
      await p.waitForTimeout(1500);
      await p.addScriptTag({ path: axePath });
      const r = await p.evaluate(async (tags) => await axe.run(document, { runOnly: { type: 'tag', values: tags } }), tags);
      out[vn + ' ' + path] = r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, n: v.nodes.length, sample: v.nodes.slice(0,2).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary||'').split('\n').slice(1,3).join(' | ').slice(0,200)) }));
      await ctx.close();
    }
  }
  await b.close();
  fs.writeFileSync(process.argv[4] || '/tmp/claude-0/-home-claude/ed2c54b6-e4b8-56cf-ae0b-e3733bceb869/scratchpad/axe-before.json', JSON.stringify(out, null, 1));
  const agg = {};
  for (const [k, vs] of Object.entries(out)) for (const v of vs) { (agg[v.id] ||= { impact: v.impact, help: v.help, pages: new Set(), n: 0, sample: v.sample }); agg[v.id].pages.add(k); agg[v.id].n += v.n; }
  console.log('pages x viewports:', Object.keys(out).length, ' clean:', Object.entries(out).filter(([k,v]) => !v.length).length);
  for (const [id, a] of Object.entries(agg)) console.log(`\n[${a.impact}] ${id} - ${a.help}\n  pages: ${[...a.pages].join(', ')}\n  nodes: ${a.n}\n  e.g. ${a.sample[0]}`);
})();

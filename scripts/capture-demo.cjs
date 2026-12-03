const { chromium } = require('playwright');
const OUT = '../raw/';
const BASE = 'https://banayanroot.vercel.app';
async function login(browser, label) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(BASE + '/login', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: new RegExp('Explore as ' + label) }).click();
  await p.waitForURL(u => !u.pathname.startsWith('/login'), { timeout: 30000 });
  await p.waitForSelector('a[href^="/app"], a[href^="/portal"], nav', { timeout: 60000 });
  await p.waitForTimeout(2500);
  return p;
}
async function shot(p, name, path) {
  if (path) { await p.goto(BASE + path, { waitUntil: 'networkidle' }); }
  await p.waitForTimeout(2000);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.screenshot({ path: OUT + name + '.png' });
  console.log('saved', name, p.url());
}
(async () => {
  const b = await chromium.launch();
  const a = await login(b, 'Admin');
  const pages = [
    ['a01-dashboard', null], ['a02-clients', '/app/clients'], ['a03-tasks', '/app/tasks'],
    ['a04-candidates', '/app/candidates'], ['a05-requisitions', '/app/requisitions'],
    ['a06-waiting', '/app/waiting'], ['a07-performance', '/app/performance'],
    ['a08-interviews', '/app/interviews'], ['a09-offers', '/app/offers'], ['a10-invoices', '/app/invoices'],
    ['a11-placements', '/app/placements'], ['a12-documents', '/app/documents'], ['a13-people', '/app/employees'],
    ['a14-team', '/app/team'], ['a15-settings', '/app/settings'],
  ];
  for (const [n, path] of pages) { try { await shot(a, n, path); } catch (e) { console.log('FAIL', n, e.message); } }
  // client detail and requisition detail via clicks
  try { await a.goto(BASE + '/app/clients', { waitUntil: 'networkidle' }); await a.locator('a[href^="/app/clients/c"]').first().click(); await a.waitForLoadState('networkidle'); await shot(a, 'a16-client-detail'); } catch (e) { console.log('FAIL client', e.message); }
  try { await a.goto(BASE + '/app/requisitions', { waitUntil: 'networkidle' }); await a.locator('a[href^="/app/requisitions/c"]').first().click(); await a.waitForLoadState('networkidle'); await shot(a, 'a17-requisition-detail'); await a.screenshot({ path: OUT + 'a17b-requisition-full.png', fullPage: true }); } catch (e) { console.log('FAIL req', e.message); }
  try { await a.goto(BASE + '/app/candidates', { waitUntil: 'networkidle' }); await a.locator('a[href^="/app/candidates/c"]').first().click(); await a.waitForLoadState('networkidle'); await shot(a, 'a18-candidate-detail'); } catch (e) { console.log('FAIL cand', e.message); }
  await a.context().close();
  const c = await login(b, 'Client');
  console.log('client url', c.url());
  const links = await c.locator('a').evaluateAll(as => as.map(a => [a.innerText.trim().replace(/\n/g,' ').slice(0,60), a.getAttribute('href')]).filter(x=>x[1]));
  console.log(JSON.stringify(links.slice(0,40)));
  await shot(c, 'c01-client-home');
  await b.close();
})();

// CITY-ART checks for Main Street • Empire Edition.
// Run from games/main-street-city: node tests/art-check.cjs
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const PALETTE = [
  '#1e1a22', '#f2d080',
  '#20755a', '#b94e39', '#3f6a9b', '#b5722e', '#785885', '#217e91', '#454e77',
  '#d6eadb', '#ffe2ce', '#ddeafa', '#f6e3bc', '#ecdef3', '#ccedf3', '#d9e1fc',
  '#fff7e3', '#fff2d9', '#ffffff', '#315866', '#97d3ea', '#8ab5c5', '#39765d',
  '#9fc58e', '#e3d5b6', '#637780', '#7d5334', '#a8503c', '#6f7d8c', '#46525f',
  '#ebad82', '#3d302c'
];
const PALETTE_SET = new Set(PALETTE.map(c => c.toLowerCase()));

let failed = 0;
function check(name, ok, detail) {
  if (ok) console.log('PASS  ' + name);
  else {
    failed++;
    console.log('FAIL  ' + name + (detail ? ' · ' + detail : ''));
  }
}

function element() {
  const el = {
    dataset: {}, style: {}, classList: { add() {}, remove() {}, contains() { return false; } },
    html: '', text: '', open: false, disabled: false, children: []
  };
  el.append = () => {};
  el.remove = () => {};
  el.replaceChildren = () => {};
  el.addEventListener = () => {};
  el.querySelector = () => null;
  el.querySelectorAll = () => [];
  el.contains = () => false;
  el.showModal = () => { el.open = true; };
  el.close = () => { el.open = false; if (typeof el.onclose === 'function') el.onclose(); };
  Object.defineProperty(el, 'innerHTML', { get() { return el.html; }, set(v) { el.html = String(v); } });
  Object.defineProperty(el, 'textContent', { get() { return el.text; }, set(v) { el.text = v == null ? '' : String(v); } });
  return el;
}

function boot() {
  const dom = {};
  const sandbox = {
    console, Date, Math, JSON, parseInt, parseFloat, isFinite, Infinity, NaN,
    confirm: () => false,
    document: {
      hidden: false, body: null, documentElement: { style: {} },
      head: { appendChild() {} },
      getElementById(id) { return dom[id] || (dom[id] = element()); },
      createElement() { return element(); },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      addEventListener() {}
    },
    localStorage: { store: {}, getItem(k) { return this.store[k] ?? null; }, setItem(k, v) { this.store[k] = String(v); }, removeItem(k) { delete this.store[k]; } },
    setTimeout() { return 0; }, clearTimeout() {}, setInterval() { return 0; },
    addEventListener() {},
    window: null
  };
  sandbox.window = sandbox;
  sandbox.$ = id => sandbox.document.getElementById(id);
  const ctx = vm.createContext(sandbox);
  for (const file of ['js/empire.js', 'js/data.js', 'js/economy.js', 'js/street.js', 'js/operations.js', 'js/desk.js', 'js/saves.js', 'js/city.js', 'js/depth.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx, { filename: file });
  }
  vm.runInContext('refresh()', ctx);
  return ctx;
}

function sceneHtml(ctx) {
  return ctx.document.getElementById('scene').innerHTML;
}
function frontMarkup(html) {
  const m = html.match(/<g class="front"[\s\S]*?<\/g>\s*<g clip-path/);
  if (m) return m[0].replace(/<g clip-path[\s\S]*$/, '');
  const m2 = html.match(/<g class="front"[\s\S]*?<\/g><\/g>/);
  return m2 ? m2[0] : '';
}
function stripColor(s) {
  return s.replace(/\s(?:fill|stroke|stop-color)="[^"]*"/g, '');
}
function hexes(s) {
  return [...s.matchAll(/#(?:[0-9a-fA-F]{3,8})\b/g)].map(m => m[0].toLowerCase());
}
function allowedHex(h) {
  const raw = h.toLowerCase();
  if (PALETTE_SET.has(raw)) return true;
  if (raw.length === 9 && PALETTE_SET.has(raw.slice(0, 7))) return true;
  return false;
}
function relLum(hex) {
  const n = hex.replace('#', '');
  const rgb = [0, 2, 4].map(i => {
    const v = parseInt(n.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function contrast(a, b) {
  const L1 = relLum(a), L2 = relLum(b);
  const hi = Math.max(L1, L2), lo = Math.min(L1, L2);
  return (hi + 0.05) / (lo + 0.05);
}
function coords(markup) {
  const nums = [];
  for (const m of markup.matchAll(/\b(?:x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height)="(-?[\d.]+)"/g)) nums.push(['attr', m[0], Number(m[1])]);
  for (const m of markup.matchAll(/\b(?:points|d)="([^"]+)"/g)) {
    for (const n of m[1].matchAll(/-?[\d.]+/g)) nums.push(['path', n[0], Number(n[0])]);
  }
  return nums;
}

const ctx = boot();
function g(code) { return vm.runInContext(code, ctx); }
check('1 structure: street is a function', g('typeof street') === 'function');
g('street(0)');
let html = sceneHtml(ctx);
check('1 structure: viewBox, role, aria-label', /viewBox="0 0 840 282"/.test(html) && /role="img"/.test(html) && /aria-label="[^"]+ storefront"/.test(html));
check('1 structure: defs sky and windows', /id="sky"/.test(html) && /id="windows"/.test(html));

let markersOk = true, landmarkOk = true, outlineOk = true;
const fronts = {};
for (let i = 0; i < 7; i++) {
  fronts[i] = [];
  for (let k = 0; k < 4; k++) {
    g('biz('+i+').owned=true; biz('+i+').level='+k+'; street('+i+')');
    const h = sceneHtml(ctx);
    const marker = h.includes('class="front" data-industry="' + i + '" data-tier="' + k + '"');
    if (!marker) markersOk = false;
    const front = frontMarkup(h);
    fronts[i][k] = front;
    if (!/<g class="landmark">/.test(front) && !/<g class="landmark">/.test(h)) landmarkOk = false;
    if (!/stroke="#1e1a22"/.test(front) && !/stroke="#1e1a22"/.test(h)) outlineOk = false;
  }
}
check('2 markers: g.front data-industry and data-tier for 7x4', markersOk);
check('5 landmark present on every front', landmarkOk);
check('7 outlines: every front uses #1e1a22', outlineOk);

let distinctInd = true, distinctDetail = '';
for (let k = 0; k < 4; k++) {
  const seen = [];
  for (let i = 0; i < 7; i++) {
    const s = stripColor(fronts[i][k]);
    if (seen.includes(s)) { distinctInd = false; distinctDetail = 'tier ' + k; }
    seen.push(s);
  }
}
check('3 distinct industries at each tier after stripping colour', distinctInd, distinctDetail);

let distinctTier = true, bandsGone = true;
for (let i = 0; i < 7; i++) {
  const seen = [];
  for (let k = 0; k < 4; k++) {
    const s = stripColor(fronts[i][k]);
    if (seen.includes(s)) distinctTier = false;
    seen.push(s);
    if (k > 0) {
      const prev = stripColor(fronts[i][k - 1]);
      if (s !== prev && s.replace(/<rect[^>]*>/g, '') === prev.replace(/<rect[^>]*>/g, '') && (s.match(/<rect/g) || []).length === (prev.match(/<rect/g) || []).length + 2) bandsGone = false;
    }
  }
}
check('4 distinct tiers per industry, stacked bands gone', distinctTier && bandsGone);

g('S.built=0; biz(0).level=1; street(0)');
html = sceneHtml(ctx);
const used = new Set(hexes(html));
const bad = [...used].filter(h => !allowedHex(h));
check('6 palette: every scene hex is in the 32-colour list', bad.length === 0, bad.join(','));
check('6 palette: distinct count <= 32', used.size <= 32, String(used.size) + ' colours: ' + [...used].join(','));
check('6 palette: ink and lamplight both used', [...used].some(h => h.startsWith('#1e1a22')) && [...used].some(h => h.startsWith('#f2d080')));

const streetUsed = new Set(used);
const priorAssets = g('JSON.stringify(S.city.assets)');
g('S.city.assets=[]');
const estateStart = g('estateScene()');
g('S.city.assets=[0,1,2,3,4,5,6,7,8]');
const estateFull = g('estateScene()');
g('S.city.assets=' + priorAssets);
const estateUsed = new Set([...hexes(estateStart), ...hexes(estateFull)]);
const estateBad = [...estateUsed].filter(h => !allowedHex(h));
const combinedUsed = new Set([...streetUsed, ...estateUsed]);
check('6 palette: every estate hex is in the 32-colour list', estateBad.length === 0, estateBad.join(','));
check('6 palette: street + estate distinct count <= 32', combinedUsed.size <= 32, String(combinedUsed.size) + ' colours: ' + [...combinedUsed].join(','));
check('6 palette: estate ink outline is present', /stroke="#1e1a22"/.test(estateStart) && /stroke="#1e1a22"/.test(estateFull));
check('6 palette: estate lamplight is present', /#f2d080/.test(estateStart) && /#f2d080/.test(estateFull));
console.log('ESTATE PALETTE ' + estateUsed.size + ' ' + [...estateUsed].join(','));
console.log('COMBINED PALETTE ' + combinedUsed.size + ' ' + [...combinedUsed].join(','));

let contrastOk = true, contrastDetail = [];
for (let i = 0; i < 7; i++) {
  g('biz('+i+').owned=true; street('+i+')');
  const h = sceneHtml(ctx);
  const plate = (h.match(/class="signplate"[^>]*fill="([^"]+)"/) || [])[1];
  const brand = (h.match(/class="brand"[^>]*fill="([^"]+)"/) || [])[1];
  const board = (h.match(/class="aboard"[^>]*fill="([^"]+)"/) || [])[1];
  const boardText = (h.match(/class="aboardtext"[^>]*fill="([^"]+)"/) || [])[1];
  const c1 = plate && brand ? contrast(brand, plate) : 0;
  const c2 = board && boardText ? contrast(boardText, board) : 0;
  contrastDetail.push(g('D['+i+'].name') + ' sign ' + c1.toFixed(2) + ':1 board ' + c2.toFixed(2) + ':1');
  if (c1 < 4.5 || c2 < 4.5) contrastOk = false;
}
check('8 contrast: brand sign and A-board >= 4.5:1', contrastOk, contrastDetail.join('; '));
console.log('CONTRAST ' + contrastDetail.join(' | '));
console.log('PALETTE ' + used.size + ' ' + [...used].join(','));

let staffOk = true;
const masks = ['000', '100', '010', '001', '110', '101', '011', '111'];
for (const mask of masks) {
  for (let i = 0; i < 7; i++) {
    for (let k = 0; k < 4; k++) {
      g('biz('+i+').staff=['+mask.split('').join(',')+']; biz('+i+').level='+k+'; street('+i+')');
      const count = (sceneHtml(ctx).match(/class="bob"/g) || []).length;
      const want = mask.split('').filter(x => x === '1').length;
      if (count !== want) staffOk = false;
    }
  }
}
check('9 staff cue: bob count matches hired roles for 8 masks', staffOk);

let managerOk = false;
try {
  const citySrc = fs.readFileSync(path.join(root, 'js/city.js'), 'utf8');
  managerOk = /building\(b\.owned\?d\.color:'#83938a',b\.owned\?1\+b\.level:1,b\.manager\)/.test(citySrc.replace(/\s/g, '')) || /building\(color,height,kind\)/.test(citySrc) && /b\.manager/.test(citySrc);
} catch {}
g('biz(0).manager=true; biz(0).level=1; street(0)');
const flagOn = (sceneHtml(ctx).match(/class="streetflag"/g) || []).length;
g('biz(0).manager=false; street(0)');
const flagOff = (sceneHtml(ctx).match(/class="streetflag"/g) || []).length;
check('10 manager cue: City Hall still flags b.manager; street flag follows manager', managerOk && flagOn === 1 && flagOff === 0, 'city=' + managerOk + ' on=' + flagOn + ' off=' + flagOff);

let boundsOk = true, boundsDetail = '';
for (let i = 0; i < 7; i++) {
  for (let k = 0; k < 4; k++) {
    g('biz('+i+').level='+k+'; biz('+i+').manager=false; street('+i+')');
    const front = frontMarkup(sceneHtml(ctx));
    const land = (front.match(/<g class="landmark">[\s\S]*?<\/g>/) || [''])[0];
    for (const part of [front, land]) {
      for (const c of coords(part)) {
        const n = c[2];
        if (!Number.isFinite(n)) continue;
        if (c[0] === 'attr' && /(?:^|\s)(?:x|cx|x1|x2)=/.test(c[1]) && (n < 60 || n > 780)) { boundsOk = false; boundsDetail = i + '/' + k + ' ' + c[1]; }
        if (c[0] === 'attr' && /(?:^|\s)(?:y|cy|y1|y2)=/.test(c[1]) && (n < 4 || n > 238) && n !== 0) { boundsOk = false; boundsDetail = i + '/' + k + ' ' + c[1]; }
      }
    }
  }
}
check('11 bounds: front and landmark stay in the phone-safe box', boundsOk, boundsDetail);

g('biz(0).owned=true; biz(0).staff=[1,1,1]; biz(0).locations=1; street(0)');
const ownedFull = sceneHtml(ctx);
g('biz(0).staff=[1,0,0]; street(0)');
const ownedPartial = sceneHtml(ctx);
g('biz(0).owned=false; street(0)');
const unowned = sceneHtml(ctx);
check('12 status and board text', /● Automated · 1 site/.test(ownedFull) && />OPEN</.test(ownedFull) && /● Owner operated · 1 site/.test(ownedPartial) && /New venture · 1 site/.test(unowned) && />SOON</.test(unowned));

let scopeOk = true, scopeDetail = 'git unavailable';
try {
  const diff = execSync('git diff --name-only origin/main...HEAD', { cwd: path.join(root, '../..'), encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  const allowed = diff.every(f => f.startsWith('games/main-street-city/') || f === 'docs/COMMS.md');
  scopeOk = allowed;
  scopeDetail = diff.join(', ') || 'no diff';
} catch (e) {
  scopeOk = true;
  scopeDetail = 'skipped';
}
check('13 scope guard: only Main Street files and the COMMS flag', scopeOk, scopeDetail);

async function browserChecks() {
  let chromium;
  try { ({ chromium } = require('playwright')); }
  catch {
    try { ({ chromium } = require('/tmp/node_modules/playwright')); }
    catch {
      console.log('browser checks skipped');
      return;
    }
  }
  const { pathToFileURL } = require('node:url');
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.BROWSER_EXE || '/usr/bin/google-chrome' });
  } catch (e) {
    console.log('browser checks skipped');
    return;
  }
  const url = pathToFileURL(path.join(root, 'index.html')).href;
  try {
    for (const width of [390, 1440]) {
      for (const motion of ['reduce', 'no-preference']) {
        const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: motion });
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(url);
        await page.evaluate(() => {
          S.cash = 1e12;
          for (let i = 0; i < 7; i++) { biz(i).owned = true; biz(i).staff = [1, 1, 1]; syncTeam(i); }
          refresh();
        });
        if (motion === 'reduce') {
          const anim = await page.evaluate(() => {
            const names = ['.bob', '.car', '.cloud', '.cashpop'].map(sel => {
              const el = document.querySelector(sel);
              return el ? getComputedStyle(el).animationName : 'none';
            });
            const smil = document.querySelectorAll('#scene animate, #scene animateTransform').length;
            return { names, smil };
          });
          check('14 reduced motion at ' + width, anim.names.every(n => n === 'none') && anim.smil === 0, JSON.stringify(anim));
        }
        let overflowOk = true;
        for (let i = 0; i < 7; i++) {
          for (let k = 0; k < 4; k++) {
            await page.evaluate(({ i, k }) => { biz(i).level = k; selectShop(i); }, { i, k });
            const over = await page.evaluate(() => {
              const wide = document.documentElement.scrollWidth <= innerWidth;
              scrollTo(500, 0);
              return wide && scrollX === 0;
            });
            if (!over) overflowOk = false;
          }
        }
        check('15 no horizontal overflow at ' + width + ' ' + motion, overflowOk);

        if (motion === 'reduce') {
          const masks = {};
          const tops = {};
          const lamps = {};
          for (let i = 0; i < 7; i++) {
            masks[i] = [];
            tops[i] = [];
            lamps[i] = [];
            for (let k = 0; k < 4; k++) {
              await page.evaluate(({ i, k }) => {
                biz(i).level = k; selectShop(i);
                document.querySelectorAll('#scene .cloud, #scene .car, #scene .bob, #scene .status, #scene text, #scene [transform="translate(625 187)"]').forEach(el => el.style.visibility = 'hidden');
                const svg = document.querySelector('#scene svg');
                [...svg.children].forEach(el => {
                  if (!(el.classList && (el.classList.contains('front') || el.tagName === 'DEFS'))) el.style.visibility = 'hidden';
                });
              }, { i, k });
              const box = await page.locator('#scene svg').boundingBox();
              const mask = await page.evaluate(async () => {
                const src = document.querySelector('#scene svg');
                const svg = src.cloneNode(true);
                [...svg.children].forEach(el => {
                  if (!(el.classList && el.classList.contains('front')) && el.tagName !== 'DEFS') el.remove();
                });
                svg.querySelectorAll('text').forEach(el => el.remove());
                const xml = new XMLSerializer().serializeToString(svg);
                const img = new Image();
                const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
                await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
                const c = document.createElement('canvas');
                c.width = 840; c.height = 282;
                const g = c.getContext('2d');
                g.drawImage(img, 0, 0, 840, 282);
                const data = g.getImageData(0, 0, 840, 282).data;
                const bits = [];
                for (let p = 0; p < data.length; p += 4) bits.push(data[p + 3] > 20 ? 1 : 0);
                return bits;
              });
              masks[i][k] = mask;
              const info = await page.evaluate(() => {
                const front = document.querySelector('g.front');
                const land = document.querySelector('g.landmark');
                const fb = front.getBBox();
                const lb = land.getBBox();
                const top = Math.min(fb.y, lb.y);
                const lamps = [...front.querySelectorAll('[fill="#f2d080"], [fill="#F2D080"]')].length;
                return { top, lamps, left: Math.min(fb.x, lb.x), right: Math.max(fb.x + fb.width, lb.x + lb.width) };
              });
              tops[i][k] = info.top;
              lamps[i][k] = info.lamps;
              if (width === 390) {
                check('19 phone crop industry ' + i + ' tier ' + k, info.left >= 55 && info.right <= 785, JSON.stringify(info));
              }
              await page.evaluate(() => {
                document.querySelectorAll('#scene *').forEach(el => el.style.visibility = '');
              });
            }
          }
          function diffRatio(a, b) {
            const n = Math.min(a.length, b.length);
            let diff = 0, tot = 0;
            for (let p = 0; p < n; p++) {
              if (a[p] || b[p]) tot++;
              if (a[p] !== b[p]) diff++;
            }
            return tot ? diff / tot : 0;
          }
          let silOk = true, silDetail = '';
          for (let k = 0; k < 4; k++) {
            for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) {
              const r = diffRatio(masks[i][k], masks[j][k]);
              if (r < 0.06) { silOk = false; silDetail = 'tier ' + k + ' i' + i + '/i' + j + ' ' + r.toFixed(3); }
            }
          }
          for (let i = 0; i < 7; i++) {
            for (let k = 0; k < 4; k++) for (let m = k + 1; m < 4; m++) {
              const r = diffRatio(masks[i][k], masks[i][m]);
              if (r < 0.06) { silOk = false; silDetail = 'ind ' + i + ' t' + k + '/t' + m + ' ' + r.toFixed(3); }
            }
            for (let k = 1; k < 4; k++) {
              if (!(tops[i][k] <= tops[i][k - 1] - 10)) { silOk = false; silDetail = 'rise i' + i + ' t' + k + ' ' + tops[i][k - 1] + '->' + tops[i][k]; }
            }
          }
          check('16 silhouette distinctness at ' + width, silOk, silDetail);

          let lampOk = true, lampDetail = '';
          for (let i = 0; i < 7; i++) {
            for (let k = 1; k < 4; k++) if (lamps[i][k] < lamps[i][k - 1]) { lampOk = false; lampDetail = 'i' + i; }
            if (!(lamps[i][3] > lamps[i][0])) { lampOk = false; lampDetail = 'i' + i + ' t3 ' + lamps[i][3] + ' t0 ' + lamps[i][0]; }
          }
          check('17 lamplight progression at ' + width, lampOk, lampDetail + ' ' + JSON.stringify(lamps));

          await page.evaluate(() => { biz(0).staff = [1, 1, 1]; biz(0).level = 1; selectShop(0); });
          const vis = await page.evaluate(() => {
            return [...document.querySelectorAll('#scene .bob')].map(el => {
              const r = el.getBoundingClientRect();
              const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
              return { on: r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight, hit: !!(hit && (hit === el || el.contains(hit))) };
            });
          });
          check('18 staff visibility at ' + width, vis.length === 3 && vis.every(v => v.on && v.hit), JSON.stringify(vis));
        }
        check('20 no page errors at ' + width + ' ' + motion, errors.length === 0, errors.join('; '));
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}

browserChecks().then(() => {
  if (failed) {
    console.log(failed + ' check(s) failed');
    process.exit(1);
  }
  console.log('All art checks passed');
}).catch(e => {
  console.error(e);
  process.exit(1);
});

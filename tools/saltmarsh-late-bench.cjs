/* SS-G7: headless late-game frame-time bench for Saltmarsh Shipping Office.
   Read-only against the game files. Needs Playwright and a Chromium browser.

   node tools/saltmarsh-late-bench.cjs
   SS_BENCH_FRAMES=90 SS_BENCH_BOATS=150 node tools/saltmarsh-late-bench.cjs
*/
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const FRAMES = Math.max(30, Number(process.env.SS_BENCH_FRAMES) || 90);
const PER_KIND = Math.max(150, Number(process.env.SS_BENCH_BOATS) || 150);
const SAVE_KEY = 'saltmarsh-shipping-save-v1';
const SIZES = [
  { id: '1280x800', width: 1280, height: 800 },
  { id: '390x844', width: 390, height: 844 }
];

function memoryStorage() {
  const map = new Map();
  return {
    get length() { return map.size; },
    key: function (i) { return Array.from(map.keys())[i] || null; },
    getItem: function (k) { return map.has(String(k)) ? map.get(String(k)) : null; },
    setItem: function (k, v) { map.set(String(k), String(v)); },
    removeItem: function (k) { map.delete(String(k)); }
  };
}

function loadModel() {
  const sandbox = {
    console: console,
    Date: Date,
    Math: Math,
    JSON: JSON,
    Object: Object,
    Array: Array,
    Number: Number,
    String: String,
    Boolean: Boolean,
    Infinity: Infinity,
    NaN: NaN,
    parseInt: parseInt,
    parseFloat: parseFloat,
    isFinite: isFinite,
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    setInterval: setInterval,
    clearInterval: clearInterval,
    localStorage: memoryStorage(),
    document: {
      body: null,
      head: { appendChild: function () {} },
      documentElement: { appendChild: function () {} },
      addEventListener: function () {},
      removeEventListener: function () {},
      createElement: function () { return { style: {}, setAttribute: function () {}, appendChild: function () {}, remove: function () {} }; }
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  [
    'shared/engine.js',
    'shared/idle-core.js',
    'shared/roster.js',
    'games/saltmarsh-shipping/model.js',
    'games/saltmarsh-shipping/phase.js'
  ].forEach(function (rel) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
  });
  return sandbox.Saltmarsh;
}

function lateSave(M) {
  const state = M.preset('final');
  state.boats.forEach(function (boat) { boat.owned = PER_KIND; });
  state.cash = 1e12;
  state.lifetime = 1e12;
  const raw = M.serialize(state, Date.now());
  if (!M.valid(raw)) throw new Error('late office save is not valid');
  const total = raw.boats.reduce(function (n, boat) { return n + boat.owned; }, 0);
  if (total < 600) throw new Error('late office has only ' + total + ' boats');
  return { raw: raw, total: total, owned: raw.boats.map(function (boat) { return boat.owned; }) };
}

function serve() {
  const types = {
    '.html': 'text/html', '.js': 'text/javascript', '.cjs': 'text/javascript',
    '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
    '.png': 'image/png', '.webmanifest': 'application/manifest+json'
  };
  return new Promise(function (ok) {
    const server = http.createServer(function (req, res) {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const file = path.join(ROOT, p);
      if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
      fs.readFile(file, function (err, data) {
        if (err) { res.writeHead(404); return res.end(); }
        res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen(0, 'localhost', function () { ok(server); });
  });
}

function percentile(sorted, p) {
  if (!sorted.length) return null;
  const i = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[i];
}

function summarize(samples) {
  const sorted = samples.slice().sort(function (a, b) { return a - b; });
  const sum = sorted.reduce(function (n, v) { return n + v; }, 0);
  return {
    frames: sorted.length,
    min: sorted[0],
    median: percentile(sorted, 50),
    p95: percentile(sorted, 95),
    max: sorted[sorted.length - 1],
    mean: sum / sorted.length
  };
}

function round(n) {
  return Math.round(n * 100) / 100;
}

(async function () {
  let chromium;
  try { chromium = require('playwright').chromium; }
  catch (e) {
    console.error('Playwright is needed for the late-game bench.');
    process.exit(2);
  }
  const browserPath = require('./find-browser.cjs');
  const M = loadModel();
  const late = lateSave(M);
  const server = await serve();
  const origin = 'http://localhost:' + server.address().port;
  const exe = browserPath();
  const browser = await chromium.launch({ executablePath: exe, headless: true });
  const results = [];
  try {
    for (const size of SIZES) {
      const context = await browser.newContext({
        viewport: { width: size.width, height: size.height },
        serviceWorkers: 'block'
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', function (err) { errors.push(err.message); });
      await page.addInitScript(function (payload) {
        localStorage.setItem(payload.key, JSON.stringify(payload.save));
      }, { key: SAVE_KEY, save: late.raw });
      await page.goto(origin + '/games/saltmarsh-shipping/index.html');
      await page.waitForSelector('#harbour');
      await page.waitForFunction(function (need) {
        const heads = Array.from(document.querySelectorAll('#boats h2')).map(function (el) { return el.textContent; });
        return heads.length === 4 && heads.every(function (text) { return text.indexOf('· ' + need) !== -1; });
      }, PER_KIND);
      const samples = await page.evaluate(function (count) {
        return new Promise(function (resolve) {
          const times = [];
          let last = 0;
          let seen = 0;
          function tick(now) {
            if (last) times.push(now - last);
            last = now;
            seen += 1;
            if (seen > count + 20) resolve(times.slice(20));
            else requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      }, FRAMES);
      const stats = summarize(samples);
      results.push({
        size: size.id,
        boats: late.total,
        errors: errors,
        stats: stats
      });
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  let failed = false;
  results.forEach(function (row) {
    const s = row.stats;
    const line = row.size + '  boats ' + row.boats +
      '  frames ' + s.frames +
      '  median ' + round(s.median) + 'ms' +
      '  p95 ' + round(s.p95) + 'ms' +
      '  max ' + round(s.max) + 'ms' +
      '  mean ' + round(s.mean) + 'ms';
    console.log(line);
    if (row.errors.length) {
      failed = true;
      row.errors.forEach(function (msg) { console.log('  page error: ' + msg); });
    }
    if (!(row.boats >= 600) || s.frames < FRAMES || !(s.median > 0)) failed = true;
  });
  if (failed) {
    console.log('FAIL — SS-G7 late-game bench');
    process.exit(1);
  }
  console.log('PASS — SS-G7 late-game bench with ' + late.total + ' boats');
})().catch(function (err) {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});

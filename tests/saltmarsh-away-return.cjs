/* SS-G8: Saltmarsh away-return harness.
   Away time runs from 60 seconds to 8 hours. Every return has something to claim.
   No game-file edits. No migration.

   Node: node tests/saltmarsh-away-return.cjs
   Browser: SaltmarshAwayReturn.runChecks(Saltmarsh, (label, ok) => check(label, ok))
*/
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SaltmarshAwayReturn = api;
})(typeof window === 'object' ? window : globalThis, function () {
  'use strict';

  const AWAY_SECONDS = [60, 300, 1800, 3600, 7200, 14400, 28800];

  function near(a, b) {
    const d = Math.abs(a - b);
    return d <= 1e-6 || d <= 1e-8 * Math.max(1, Math.abs(a), Math.abs(b));
  }

  function workingOffice(M, sheds) {
    const state = M.fresh();
    state.trips = M.HAND_TRIPS;
    state.boats[0].owned = 10;
    state.warehouses = sheds;
    state.cash = 40;
    state.lifetime = 40;
    return state;
  }

  function withClock(wall, fn) {
    const clock = (typeof window === 'object' && window.Date) ? window.Date : Date;
    const realNow = clock.now;
    clock.now = function () { return wall; };
    try { return fn(); }
    finally { clock.now = realNow; }
  }

  function runChecks(M, check) {
    let n = 0;
    function ok(label, pass) {
      n += 1;
      check(label, !!pass);
    }

    ok('a closed return starts at 60 seconds', AWAY_SECONDS[0] === 60);
    ok('the harness covers eight hours', AWAY_SECONDS[AWAY_SECONDS.length - 1] === 8 * 3600);
    ok('one shed holds 2 hours and four sheds hold 8 hours', M.offlineCap(workingOffice(M, 1)) === 2 * 3600 && M.offlineCap(workingOffice(M, 4)) === 8 * 3600);

    const wall = 1_700_000_000_000;
    withClock(wall, function () {
      const short = workingOffice(M, 4);
      const idleShort = M.createIdle(short, function () {});
      const under = idleShort.start(wall - 59 * 1000);
      idleShort.stop();
      ok('fifty-nine seconds away is not a return to claim', under == null && short.cash === 40);

      AWAY_SECONDS.forEach(function (away) {
        const office = workingOffice(M, 4);
        const rate = M.income(office) + (M.routeIncome ? M.routeIncome(office) : 0);
        const before = office.cash;
        const idle = M.createIdle(office, function () {});
        const summary = idle.start(wall - away * 1000);
        idle.stop();
        const copy = M.awayCopy(office, summary, {
          before: before,
          after: office.cash,
          boatGain: summary && summary.gained,
          captains: [],
          openPage: false
        });
        const hours = away / 3600;
        ok(away + 's away is a closed return', summary && summary.away === away && summary.capped === false && summary.credited === away);
        ok(away + 's away pays half rate for the credited time', summary && near(summary.gained, rate * away * M.OFFLINE_RATE) && office.cash > before);
        ok(away + 's away has a log to claim', copy && copy.title === 'While you were away' && /50%/.test(copy.lead) && copy.lines.some(function (line) { return /boats added/.test(line); }) && copy.lines.some(function (line) { return /came back to/.test(line); }));
        if (away >= 3600) {
          ok(away + 's away names the gone time', /You were gone/.test(copy.lead));
        } else {
          ok(away + 's away still names the gone time', /You were gone/.test(copy.lead) && hours < 1);
        }
      });

      const capped = workingOffice(M, 1);
      const idleCap = M.createIdle(capped, function () {});
      const long = idleCap.start(wall - 8 * 3600 * 1000);
      idleCap.stop();
      const capCopy = M.awayCopy(capped, long, { before: 40, after: capped.cash, boatGain: long && long.gained, openPage: false });
      ok('eight hours away with one shed still has coins to claim', long && long.capped && long.credited === 2 * 3600 && capped.cash > 40);
      ok('that capped return still opens the away log', capCopy && /While you were away/.test(capCopy.title) && /2 hours/.test(capCopy.lead));
    });

    return n;
  }

  return { runChecks: runChecks, AWAY_SECONDS: AWAY_SECONDS };
});

if (typeof require === 'function' && typeof module === 'object' && require.main === module) {
  const fs = require('fs');
  const path = require('path');
  const vm = require('vm');
  const ROOT = path.resolve(__dirname, '..');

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
    addEventListener: function () {},
    removeEventListener: function () {},
    document: {
      body: null,
      title: '',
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

  const results = [];
  module.exports.runChecks(sandbox.Saltmarsh, function (label, pass) {
    results.push({ label: label, pass: !!pass });
    console.log((pass ? 'PASS' : 'FAIL') + ' — ' + label);
    if (!pass) process.exitCode = 1;
  });
  const failed = results.filter(function (row) { return !row.pass; }).length;
  console.log((failed ? 'FAIL' : 'PASS') + ' — ' + results.length + ' SS-G8 away-return checks');
  if (failed) process.exit(1);
}

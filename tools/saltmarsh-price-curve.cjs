/* SS-G9: Saltmarsh boat price-curve sensitivity.
   Read-only against the game files. Does not change prices.

   node tools/saltmarsh-price-curve.cjs
*/
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const OWNED = [0, 1, 10, 24, 25, 50, 100];
const GROWTHS = [1.05, null, 1.15];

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

function loadGame() {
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
    addEventListener: function () {},
    removeEventListener: function () {},
    localStorage: memoryStorage(),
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
  return { M: sandbox.Saltmarsh, Idle: sandbox.Idle };
}

function officeFor(M, index, owned) {
  const state = M.fresh();
  state.trips = M.HAND_TRIPS;
  state.cash = 1e18;
  state.boats[0].owned = Math.max(owned, M.SLOOP_AT);
  if (index >= 2) state.boats[1].owned = Math.max(owned, M.UNLOCK_AT);
  if (index >= 3) state.boats[2].owned = Math.max(owned, M.UNLOCK_AT);
  state.boats[index].owned = owned;
  return state;
}

function money(n) {
  if (!isFinite(n)) return '∞';
  if (n < 1000) return (Math.round(n * 100) / 100).toString();
  const units = ['', 'K', 'M', 'B', 'T'];
  let v = n;
  let u = 0;
  while (v >= 1000 && u < units.length - 1) { v /= 1000; u += 1; }
  return (Math.round(v * 100) / 100) + units[u];
}

const game = loadGame();
const M = game.M;
const Idle = game.Idle;
let failed = false;

function fail(msg) {
  failed = true;
  console.log('FAIL — ' + msg);
}

console.log('SS-G9 Saltmarsh price-curve sensitivity');
console.log('Next-boat prices from the live quote, then the same base at growth 1.05 and 1.15.');

M.BOATS.forEach(function (boat, index) {
  console.log('');
  console.log(boat.name + '  base ' + boat.base + '  growth ' + boat.growth);
  let prev = 0;
  OWNED.forEach(function (owned) {
    const state = officeFor(M, index, owned);
    const quote = M.quote(state, index, 1);
    const expect = Idle.bulkCost(boat.base, boat.growth, owned, 1);
    if (quote.blocked) fail(boat.name + ' at ' + owned + ' is blocked: ' + quote.blocked);
    if (Math.abs(quote.cost - expect) > 1e-6 * Math.max(1, expect)) {
      fail(boat.name + ' quote ' + quote.cost + ' does not match bulkCost ' + expect);
    }
    if (!(quote.cost > prev)) fail(boat.name + ' price did not rise at owned ' + owned);
    prev = quote.cost;
    const ten = Idle.bulkCost(boat.base, boat.growth, owned, 10);
    const low = Idle.bulkCost(boat.base, 1.05, owned, 1);
    const high = Idle.bulkCost(boat.base, 1.15, owned, 1);
    if (!(low < quote.cost && quote.cost < high) && owned > 0) {
      fail(boat.name + ' growth band does not bracket the live price at owned ' + owned);
    }
    console.log(
      '  owned ' + owned +
      '  next ' + money(quote.cost) +
      '  ten ' + money(ten) +
      '  growth 1.05 ' + money(low) +
      '  growth 1.15 ' + money(high)
    );
  });
});

if (failed) {
  console.log('FAIL — SS-G9 price-curve sensitivity');
  process.exit(1);
}
console.log('');
console.log('PASS — SS-G9 price-curve sensitivity');

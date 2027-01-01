/* SS-G6: Saltmarsh save round-trip for the current save shape only.
   No migration. No game-file edits.

   Node: node tests/saltmarsh-save-roundtrip.cjs
   Browser: SaltmarshSaveRoundtrip.runChecks(Saltmarsh, (label, ok) => check(label, ok))
*/
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SaltmarshSaveRoundtrip = api;
})(typeof window === 'object' ? window : globalThis, function () {
  'use strict';

  const SAVE_KEY = 'saltmarsh-shipping-save-v1';
  const SAVE_VERSION = 1;
  const CURRENT_KEYS = [
    'v', 'game', 'cash', 'lifetime', 'seen', 'bulk', 'trips', 'warehouses', 'sound',
    'boats', 'captains', 'fittings', 'forks', 'waivedSheds', 'marks', 'fleetSeen',
    'routes', 'lights', 'routeGross', 'routeCut', 'quotes', 'lightQuotes', 'quayQuote',
    'finaleCost', 'voyages', 'routeGear', 'gearQuote', 'played', 'ended', 'ending',
    'born', 'charts', 'keptCaptain', 'pilot', 'pilotQuote', 'provisions', 'provisionQuote',
    'prepDone', 'prepChoices', 'works', 'workQuote', 'peekQuotes', 'goalCursor', 'jobs', 'log'
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function canonical(value) {
    if (Array.isArray(value)) return value.map(canonical);
    if (value && typeof value === 'object') {
      const out = {};
      Object.keys(value).sort().forEach(function (key) {
        out[key] = canonical(value[key]);
      });
      return out;
    }
    return value;
  }

  function same(a, b) {
    return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
  }

  function filledOffice(M) {
    const state = M.fresh();
    state.cash = 1842.5;
    state.lifetime = 9600;
    state.seen = 1_700_000_000_000;
    state.bulk = 10;
    state.trips = 3;
    state.warehouses = 3;
    state.sound = 2;
    state.boats[0].owned = 32;
    state.boats[1].owned = 10;
    state.boats[2].owned = 10;
    state.boats[3].owned = 16;
    state.captains[0].hired = true;
    state.captains[0].brought = 179;
    state.captains[0].hauls = 4;
    state.captains[1].hired = true;
    state.captains[1].brought = 710;
    state.captains[1].hauls = 2;
    state.captains[2].hired = true;
    state.captains[2].brought = 9000;
    state.captains[2].hauls = 1;
    state.captains[3].hired = true;
    state.captains[3].brought = 54000;
    state.captains[3].hauls = 1;
    state.fittings = { 'sloop-hull': true, 'schooner-hold': true, 'bark-hold': true };
    state.forks = { sloop: 'fit', schooner: 'fit', quay: 'hold' };
    state.waivedSheds = 2;
    state.marks = 3;
    state.fleetSeen = true;
    state.routes = { kelp: 4, gull: 3, tea: 2, headland: 2, reed: 1, night: 1 };
    state.lights = { pier: 2, headland: 2, reed: 1, quay: 0 };
    state.routeGross = { kelp: 120, gull: 80, tea: 40 };
    state.routeCut = { gull: 6 };
    state.quotes = { kelp: { cost: 26, depth: 1 } };
    state.lightQuotes = { pier: 90 };
    state.quayQuote = { lamp: 48, hold: 48 };
    state.finaleCost = 2400;
    state.voyages = 12;
    state.routeGear = { kelp: true, night: true };
    state.gearQuote = { id: 'gull', cost: 18 };
    state.played = 1800;
    state.ended = false;
    state.ending = null;
    state.born = 1_699_000_000_000;
    state.charts = 2;
    state.keptCaptain = 'wren';
    state.pilot = 'coal';
    state.pilotQuote = 72;
    state.provisions = 3;
    state.provisionQuote = { name: 'Food for the crew', cost: 3600000000 };
    state.prepDone = { canvas: true, victuals: 'fresh' };
    state.prepChoices = { victuals: 'fresh' };
    state.works = 5;
    state.workQuote = { index: 2, name: 'Mend the nets', cost: 40 };
    state.peekQuotes = { tea: 28 };
    state.goalCursor = 4;
    state.jobs = {
      wren: { job: 'haul', since: 12345 },
      bramble: { job: 'haul', since: 23456 },
      hollis: { job: 'haul', since: 34567 },
      pell: { job: 'haul', since: 45678 }
    };
    state.log = [
      { t: 50, text: 'A gull on the ledger.' },
      { t: 80, text: 'Capt. Wren is back with 179 coins. A gull took one off the pile.' }
    ];
    return state;
  }

  function endedOffice(M) {
    const state = M.preset('final');
    state.cash = 0;
    state.ended = true;
    state.ending = M.statsOf(state, 1_700_000_100_000);
    state.log = [{ t: 90, text: 'The last voyage goes out past the lights. The office grows quiet.' }];
    return state;
  }

  function newHarbourOffice(M) {
    const state = M.preset('final');
    M.newHarbour(state, 3, 1_700_000_200_000);
    return state;
  }

  function roundTrip(M, state, seen) {
    const raw = M.serialize(state, seen);
    const packed = clone(raw);
    const back = M.restore(packed);
    const again = M.serialize(back, seen);
    return { raw: raw, packed: packed, back: back, again: again };
  }

  function runChecks(M, check) {
    if (!M || typeof M.serialize !== 'function' || typeof M.restore !== 'function') {
      check('Saltmarsh save helpers are loaded', false);
      return 0;
    }

    let n = 0;
    function ok(label, pass) {
      n += 1;
      check(label, !!pass);
    }

    ok('the current save key is saltmarsh-shipping-save-v1', M.SAVE_KEY === SAVE_KEY);
    ok('the current save version is 1', M.SAVE_VERSION === SAVE_VERSION);

    const fresh = M.fresh();
    const freshTrip = roundTrip(M, fresh, 1000);
    ok('a fresh office serializes as a valid current save', M.valid(freshTrip.raw) && freshTrip.raw.v === 1 && freshTrip.raw.game === 'saltmarsh-shipping');
    ok('a fresh office round-trip keeps every current field', same(freshTrip.raw, freshTrip.again));
    ok('openSave loads a fresh current save', same(M.serialize(M.openSave(freshTrip.packed), 1000), freshTrip.raw));

    CURRENT_KEYS.forEach(function (key) {
      ok('a fresh save writes the current field ' + key, Object.prototype.hasOwnProperty.call(freshTrip.raw, key));
    });

    const mid = filledOffice(M);
    const midTrip = roundTrip(M, mid, 999);
    ok('a filled office is a valid current save', M.valid(midTrip.raw));
    ok('a filled office round-trip keeps cash, fleet, captains, routes and lights', same(midTrip.raw, midTrip.again));
    ok('a filled office keeps Wren, Bramble, Hollis and Pell on their hauls', midTrip.back.captains[0].hired && midTrip.back.captains[1].hired && midTrip.back.captains[2].hired && midTrip.back.captains[3].hired && midTrip.back.jobs.wren.since === 12345 && midTrip.back.jobs.pell.since === 45678);
    ok('a filled office keeps the quay hold, coal pilot and kept captain', midTrip.back.forks.quay === 'hold' && midTrip.back.pilot === 'coal' && midTrip.back.keptCaptain === 'wren' && midTrip.back.sound === 2);
    ok('a filled office keeps the harbour log', midTrip.back.log.length === 2 && midTrip.back.log[0].text === 'A gull on the ledger.');

    ['fleet', 'lamps', 'final'].forEach(function (name) {
      const preset = M.preset(name);
      const trip = roundTrip(M, preset, 2000);
      ok('the ' + name + ' desk is a valid current save', M.valid(trip.raw));
      ok('the ' + name + ' desk round-trips without a field change', same(trip.raw, trip.again));
    });

    const ended = endedOffice(M);
    const endedTrip = roundTrip(M, ended, 3000);
    ok('an ended office is a valid current save', M.valid(endedTrip.raw) && endedTrip.raw.ended === true);
    ok('an ended office round-trip keeps the ending totals', same(endedTrip.raw, endedTrip.again) && endedTrip.back.ended && endedTrip.back.ending && endedTrip.back.ending.lifetime === ended.lifetime);

    const harbour = newHarbourOffice(M);
    const harbourTrip = roundTrip(M, harbour, 4000);
    ok('a new harbour with Capt. Pell is a valid current save', M.valid(harbourTrip.raw) && harbourTrip.raw.keptCaptain === 'pell');
    ok('a new harbour round-trip keeps the carried captain and charts', same(harbourTrip.raw, harbourTrip.again) && harbourTrip.back.keptCaptain === 'pell' && harbourTrip.back.charts === harbour.charts);

    const encoded = clone(midTrip.raw);
    const decoded = M.openSave(encoded);
    ok('JSON text of the current save loads back to the same office', same(M.serialize(decoded, 999), midTrip.raw));

    let threw = false;
    let junk = null;
    try { junk = M.openSave(null); } catch (e) { threw = true; }
    try { M.openSave('{'); } catch (e) { threw = true; }
    try { M.openSave({ game: 'other', v: 1 }); } catch (e) { threw = true; }
    try { M.restore('not-a-save'); } catch (e) { threw = true; }
    ok('a missing or foreign save starts a new office and does not throw', threw === false && junk.trips === 0 && junk.cash === 0 && junk.boats[0].owned === 0);

    const wrongVersion = clone(midTrip.raw);
    wrongVersion.v = 2;
    ok('a save that is not the current version is refused', M.valid(wrongVersion) === false && M.openSave(wrongVersion).cash === 0);

    const longLog = filledOffice(M);
    longLog.log = [];
    for (let i = 0; i < 16; i++) longLog.log.push({ t: i, text: 'Harbour line ' + i });
    const trimmed = M.restore(M.serialize(longLog, 1));
    ok('the current save keeps at most twelve harbour log lines', trimmed.log.length === 12 && trimmed.log[0].text === 'Harbour line 0');

    return n;
  }

  return { runChecks: runChecks, CURRENT_KEYS: CURRENT_KEYS, SAVE_KEY: SAVE_KEY, SAVE_VERSION: SAVE_VERSION };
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

  const results = [];
  const api = module.exports;
  api.runChecks(sandbox.Saltmarsh, function (label, pass) {
    results.push({ label: label, pass: !!pass });
    console.log((pass ? 'PASS' : 'FAIL') + ' — ' + label);
    if (!pass) process.exitCode = 1;
  });
  const failed = results.filter(function (row) { return !row.pass; }).length;
  console.log((failed ? 'FAIL' : 'PASS') + ' — ' + results.length + ' SS-G6 save round-trip checks');
  if (failed) process.exit(1);
}

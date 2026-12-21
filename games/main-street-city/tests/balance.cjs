// CITY-BAL balance harness for Main Street • Empire Edition.
// Run from games/main-street-city: node tests/balance.cjs
// tests/run.cjs loads scenarios inside the page scripts. It does not spawn
// other files. Run this script beside it. Both must pass on their own.
//
// The harness boots the real classic scripts (portable save mode, no shared
// engine) and calls work, transact, advance, parcel, board, accept and study.
// It never assigns S.cash. Milestone bonuses are the game's own grants.
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
const scripts = [
  'js/empire.js',
  'js/data.js',
  'js/economy.js',
  'js/street.js',
  'js/operations.js',
  'js/desk.js',
  'js/saves.js',
  'js/city.js',
  'js/depth.js',
  'js/99-boot.js'
];

function element() {
  const el = {
    dataset: {},
    style: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    children: [],
    html: '',
    text: '',
    open: false,
    disabled: false,
    value: '',
    scrollTop: 0
  };
  el.append = () => {};
  el.remove = () => {};
  el.replaceChildren = () => {};
  el.addEventListener = () => {};
  el.focus = () => {};
  el.click = () => {};
  el.setAttribute = () => {};
  el.removeAttribute = () => {};
  el.querySelector = () => null;
  el.querySelectorAll = () => [];
  el.contains = () => false;
  el.showModal = () => { el.open = true; };
  el.close = () => {
    el.open = false;
    if (typeof el.onclose === 'function') el.onclose();
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return el.html; },
    set(v) { el.html = String(v); }
  });
  Object.defineProperty(el, 'textContent', {
    get() { return el.text; },
    set(v) { el.text = v == null ? '' : String(v); }
  });
  return el;
}

function boot(stubUi) {
  const dom = {};
  const sandbox = {
    simTime: 1000000000000,
    ANCHOR_ONLY: false,
    assert,
    console,
    confirm: () => false,
    document: {
      hidden: false,
      body: null,
      documentElement: { style: {} },
      head: { appendChild() {} },
      getElementById(id) { return dom[id] || (dom[id] = element()); },
      createElement() { return element(); },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      addEventListener() {}
    },
    localStorage: {
      getItem() { return null; },
      setItem() {},
      removeItem() {}
    },
    setTimeout() { return 0; },
    clearTimeout() {},
    setInterval() { return 0; },
    clearInterval() {},
    addEventListener() {},
    requestAnimationFrame() { return 0; },
    cancelAnimationFrame() {},
    URL: { createObjectURL() { return ''; }, revokeObjectURL() {} }
  };
  sandbox.Date = class Clock extends Date {
    static now() { return sandbox.simTime; }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const file of scripts) {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx, { filename: file });
  }
  if (stubUi) {
    vm.runInContext(`
      paint = function(){};
      refresh = function(){};
      street = function(){};
      save = function(){};
      toast = function(){};
      modal = function(){};
      projectCard = function(){};
      cityLive = function(){};
      renderBody = function(){};
      log = function(){};
    `, ctx);
  }
  return ctx;
}

const driver = String.raw`
const TICK = 250;
const PHASE = 120000;
const MIN30 = 30 * 60 * 1000;
const NAMES = ['Value', 'Standard', 'Premium'];

function audit(label) {
  assert(Number.isFinite(S.cash) && S.cash >= -1e-9, label + ' cash ' + S.cash);
  assert(Number.isFinite(S.earned) && S.earned >= -1e-9, label + ' earned');
  assert(Number.isFinite(idle()), label + ' idle');
  for (let i = 0; i < 7; i++) {
    const f = calc(i);
    for (const n of [f.price, f.demand, f.flow, f.profit, ...f.rates]) {
      assert(Number.isFinite(n), label + ' calc ' + i);
    }
  }
}

function snap() {
  return JSON.stringify({ S: S, last: last, simTime: simTime });
}
function restore(raw) {
  const o = JSON.parse(raw);
  S = o.S;
  last = o.last;
  simTime = o.simTime;
}
function advanceBy(ms) {
  let left = ms;
  while (left > 0) {
    const step = Math.min(left, 7 * 3600 * 1000);
    simTime += step;
    advance(simTime);
    if (last !== simTime) throw new Error('clock separated from last');
    left -= step;
  }
}
function salesRate() { return idle() - extras(); }
function msUntilEarnedWall() {
  const walls = [];
  if (!S.claimed.includes(10) && S.earned < 1e6) walls.push(1e6);
  if (!S.claimed.includes(15) && S.earned < 1e9) walls.push(1e9);
  const rate = salesRate();
  if (!(rate > 0) || !walls.length) return Infinity;
  let best = Infinity;
  for (const wall of walls) best = Math.min(best, Math.ceil((wall - S.earned) / rate * 1000));
  return best;
}
function rateStable() {
  const market = S.city.market;
  const base = idle();
  const origin = Math.floor(market / 120) * 120;
  let ok = true;
  for (const add of [0, 120, 240, 360]) {
    S.city.market = origin + add;
    if (Math.abs(idle() - base) > 1e-6 * Math.max(1, Math.abs(base))) ok = false;
  }
  S.city.market = market;
  return ok;
}
function idleUntil(goal) {
  check();
  let spins = 0;
  while (S.cash + 1e-8 < goal) {
    if (++spins > 20000) throw new Error('idleUntil stuck at ' + S.cash + ' need ' + goal + ' rate ' + idle());
    const rate = idle();
    if (!(rate > 0)) throw new Error('no income while waiting for ' + goal);
    let ms = Math.ceil((goal - S.cash) / rate * 1000);
    const wall = msUntilEarnedWall();
    let partial = false;
    if (wall < ms) {
      ms = Math.max(1, wall);
      partial = true;
    }
    if (!rateStable()) {
      advanceBy(1000);
      continue;
    }
    ms = Math.max(1, Math.min(ms, 7 * 3600 * 1000));
    if (ms === 7 * 3600 * 1000) partial = true;
    const cash0 = S.cash;
    const claimed0 = S.claimed.length;
    advanceBy(ms);
    if (!partial && S.claimed.length === claimed0) {
      const expected = cash0 + rate * (ms / 1000);
      const tol = 1e-4 * Math.max(1, Math.abs(expected));
      if (Math.abs(S.cash - expected) > tol) {
        throw new Error('cash drift got ' + S.cash + ' expected ' + expected + ' rate ' + rate);
      }
    }
    audit('idleUntil');
  }
}

function stamp(events, origin, name, extra) {
  if (events.some(e => e.name === name)) return;
  events.push(Object.assign({
    name: name,
    ms: simTime - origin,
    cash: S.cash,
    earned: S.earned,
    idle: idle(),
    sold: biz(0).sold,
    stars: S.stars,
    tech0: S.tech[0],
    land: S.city.land[0][0],
    claimed: S.claimed.slice()
  }, extra || {}));
}

function act(policy, events, origin) {
  for (let i = 0; i < 7; i++) {
    if (!biz(i).owned || !biz(i).staff.some(n => n < 1)) continue;
    S.selected = i;
    work(0); work(1); work(2);
  }
  for (let i = 0; i < 7; i++) {
    if (!biz(i).owned) continue;
    for (let j = 0; j < 3; j++) {
      if (biz(i).staff[j] < 1 && S.cash + 1e-9 >= hcost(i, j)) {
        S.selected = i;
        transact('hire', j);
        if (i === 0 && j === 0) stamp(events, origin, 'hire1');
        if (i === 0 && j === 1) stamp(events, origin, 'hire2');
        if (i === 0 && j === 2) stamp(events, origin, 'hire3');
      }
    }
  }
  const coffeeFull = full(biz(0));
  if (policy.contract && !policy.ordered && coffeeFull && !S.order) {
    S.selected = 0;
    board();
    accept(0);
    policy.ordered = true;
    stamp(events, origin, 'standing-order', {
      qty: S.order.qty,
      reward: S.order.reward,
      orderStars: S.order.stars
    });
  }
  if (policy.research && S.stars >= 1 && S.tech[0] === 0) {
    study(0);
    stamp(events, origin, 'training');
  }
  if (policy.parcel && !(policy.deferParcel && !biz(1).owned)) {
    if (S.city.land[0][0] === 0 && S.cash + 1e-9 >= parcelCost(0, 'buy')) {
      parcel(0, 'buy');
      stamp(events, origin, 'parcel-lot', { spent: parcelCost(0, 'buy') });
    }
    if (S.city.land[0][0] === 1 && S.cash + 1e-9 >= parcelCost(0, policy.parcel)) {
      const spent = parcelCost(0, policy.parcel);
      parcel(0, policy.parcel);
      stamp(events, origin, 'parcel-built', { use: policy.parcel, spent: spent });
    }
  }
  const built = !policy.parcel || (policy.parcel === 'rent' ? S.city.land[0][0] === 2 : S.city.land[0][0] === 3);
  const allowShop = !policy.parcelBeforeShop || built;
  if (allowShop && policy.shop !== false && !biz(1).owned && biz(0).owned && S.cash + 1e-9 >= D[1].cost) {
    S.selected = 1;
    transact('open');
    if (biz(1).owned) stamp(events, origin, 'second-store');
  }
  if (biz(1).owned && full(biz(1))) stamp(events, origin, 'pizza-staffed');
  audit(policy.name);
}

function finished(policy) {
  if (policy.parcel) {
    const kind = S.city.land[0][0];
    const want = policy.parcel === 'rent' ? 2 : 3;
    if (kind !== want) return false;
  }
  if (policy.shop === false) return true;
  return biz(1).owned;
}

function openingAnchor() {
  const origin = simTime;
  assert.equal(S.cash, 0);
  assert.equal(biz(0).owned, true);
  assert.equal(biz(0).staff.join(','), '0,0,0');
  S.selected = 0;
  work(0); work(1); work(2);
  assert.equal(S.cash, 30);
  assert.equal(biz(0).sold, 1);
  transact('hire', 0);
  assert.equal(S.cash, 35);
  assert.equal(biz(0).staff[0], 1);
  let hire2 = null;
  let hire3 = null;
  let guard = 0;
  while (biz(0).staff[2] < 1) {
    if (++guard > 200) throw new Error('hires did not finish, cash ' + S.cash);
    simTime += TICK;
    advance(simTime);
    S.selected = 0;
    work(0); work(1); work(2);
    if (biz(0).staff[1] < 1 && S.cash + 1e-9 >= hcost(0, 1)) {
      transact('hire', 1);
      hire2 = simTime - origin;
    } else if (biz(0).staff[2] < 1 && S.cash + 1e-9 >= hcost(0, 2)) {
      transact('hire', 2);
      hire3 = simTime - origin;
    }
  }
  audit('anchor');
  return {
    cashAfterSale: 30,
    cashAfterHire1: 35,
    hire1Ms: 0,
    hire2Ms: hire2,
    hire3Ms: hire3,
    cash: S.cash,
    earned: S.earned,
    sold: biz(0).sold,
    idle: idle(),
    staff: biz(0).staff.slice(),
    claimed: S.claimed.slice(),
    market: S.city.market
  };
}

function runPathWithSnaps(policy) {
  policy = Object.assign({ ordered: false, shop: true, parcelBeforeShop: false, deferParcel: false, research: false, contract: false, parcel: null }, policy);
  const origin = simTime;
  const events = [];
  const cap = 30 * 60 * 1000;
  function actSnap() {
    const before = events.length;
    act(policy, events, origin);
    for (let i = before; i < events.length; i++) events[i].snap = snap();
  }
  actSnap();
  let guard = 0;
  while (!finished(policy)) {
    if (simTime - origin > cap || ++guard > cap / TICK + 5) {
      throw new Error(policy.name + ' did not finish ' + JSON.stringify(events.map(e => e.name + '@' + e.ms)));
    }
    simTime += TICK;
    advance(simTime);
    actSnap();
  }
  const hire3 = events.find(e => e.name === 'hire3');
  let hireForecast = null;
  if (hire3 && hire3.snap) {
    const back = snap();
    restore(hire3.snap);
    hireForecast = [0, 1, 2].map(mode => {
      const f = calc(0, simTime, mode);
      return { mode: NAMES[mode], price: f.price, demand: f.demand, flow: f.flow, profit: f.profit };
    });
    restore(back);
  }
  return { name: policy.name, events: events.map(e => Object.assign({}, e, { snap: undefined })), snaps: {
    hire3: hire3 && hire3.snap
  }, hireForecast: hireForecast };
}

function publicEvents(path) {
  return {
    name: path.name,
    events: path.events,
    hireForecast: path.hireForecast
  };
}

function clickProbe(staffed) {
  restore(staffed);
  const idleSnap = snap();
  advanceBy(20000);
  const idleCash = S.cash;
  const idleSold = biz(0).sold;
  restore(idleSnap);
  for (let k = 0; k < 80; k++) {
    simTime += TICK;
    advance(simTime);
    S.selected = 0;
    work(0); work(1); work(2);
  }
  return {
    seconds: 20,
    idleCash: idleCash,
    idleSold: idleSold,
    activeCash: S.cash,
    activeSold: biz(0).sold,
    idleRate: null
  };
}

function jumpProof(staffed) {
  restore(staffed);
  const rate = idle();
  const cash0 = S.cash;
  const start = snap();
  advanceBy(10000);
  const jumped = S.cash;
  restore(start);
  for (let k = 0; k < 40; k++) {
    simTime += TICK;
    advance(simTime);
  }
  const ticked = S.cash;
  const expected = cash0 + rate * 10;
  assert(Math.abs(jumped - expected) <= 1e-4 * Math.max(1, Math.abs(expected)), jumped + ' != ' + expected);
  assert(Math.abs(ticked - jumped) <= 1e-4 * Math.max(1, Math.abs(jumped)), ticked + ' != ' + jumped);
  return { rate: rate, jumped: jumped, ticked: ticked, expected: expected };
}

function align(raw) {
  restore(raw);
  const rem = (120 - (S.city.market % 120)) % 120;
  if (rem > 1e-6) advanceBy(Math.round(rem * 1000));
  return snap();
}

function pricingFrom(staffed) {
  const aligned = align(staffed);
  return NAMES.map((name, mode) => {
    restore(aligned);
    S.selected = 0;
    transact('mode', mode);
    const phases = [];
    const pressureTable = [0, 0.08, 0.18, 0.04];
    const pressureName = ['Normal trading', 'Rival coupons', 'Rival clearance', 'Quieter streets'];
    for (let p = 0; p < 4; p++) {
      const f = calc(0);
      const idx = Math.floor(S.city.market / 120) % 4;
      const earned0 = S.earned;
      const sold0 = biz(0).sold;
      const t0 = simTime;
      advanceBy(PHASE);
      const dt = (simTime - t0) / 1000;
      phases.push({
        phase: p,
        pressure: pressureTable[idx],
        market: pressureName[idx],
        forecastPrice: f.price,
        forecastDemand: f.demand,
        forecastFlow: f.flow,
        forecastProfit: f.profit,
        actualProfit: (S.earned - earned0) / dt,
        actualSold: (biz(0).sold - sold0) / dt,
        earned: S.earned - earned0,
        sold: biz(0).sold - sold0,
        seconds: dt
      });
    }
    const cycleEarned = phases.reduce((s, p) => s + p.earned, 0);
    const cycleSold = phases.reduce((s, p) => s + p.sold, 0);
    restore(aligned);
    S.selected = 0;
    transact('mode', mode);
    const forecast = calc(0);
    const earned0 = S.earned;
    const sold0 = biz(0).sold;
    const ticks = PHASE * 4 / TICK;
    for (let k = 0; k < ticks; k++) {
      simTime += TICK;
      advance(simTime);
      S.selected = 0;
      work(0); work(1); work(2);
    }
    const activeSeconds = ticks * TICK / 1000;
    return {
      mode: name,
      phases: phases,
      cycle: {
        seconds: 480,
        earned: cycleEarned,
        sold: cycleSold,
        actualProfit: cycleEarned / 480,
        actualSold: cycleSold / 480
      },
      active: {
        seconds: activeSeconds,
        forecastProfit: forecast.profit,
        forecastDemand: forecast.demand,
        forecastFlow: forecast.flow,
        earned: S.earned - earned0,
        sold: biz(0).sold - sold0,
        actualProfit: (S.earned - earned0) / activeSeconds,
        actualSold: (biz(0).sold - sold0) / activeSeconds
      }
    };
  });
}

function understaffedThrough(maxIndex) {
  for (let i = 0; i <= maxIndex; i++) {
    if (biz(i).owned && biz(i).staff.some(n => n < 1)) return true;
  }
  return false;
}
function staffedThrough(maxIndex) {
  for (let i = 0; i <= maxIndex; i++) {
    if (!biz(i).owned || biz(i).staff.some(n => n < 1)) return false;
  }
  return true;
}
function unmetCost(maxIndex) {
  for (let i = 0; i <= maxIndex; i++) {
    if (!biz(i).owned) {
      if (i === 0 || (biz(i - 1).owned && full(biz(i - 1)))) return { cost: D[i].cost, kind: 'open', index: i };
      return null;
    }
    for (let j = 0; j < 3; j++) {
      if (biz(i).staff[j] < 1) return { cost: hcost(i, j), kind: 'hire', index: i, role: j };
    }
  }
  return null;
}
function expandThrough(maxIndex) {
  const origin = simTime;
  const opens = [];
  let guard = 0;
  while (!staffedThrough(maxIndex)) {
    if (++guard > 200000) throw new Error('expand stuck at ' + maxIndex + ' cash ' + S.cash + ' owned ' + owned());
    for (let i = 0; i <= maxIndex; i++) {
      if (!biz(i).owned || !biz(i).staff.some(n => n < 1)) continue;
      S.selected = i;
      work(0); work(1); work(2);
    }
    for (let i = 0; i <= maxIndex; i++) {
      if (!biz(i).owned) continue;
      for (let j = 0; j < 3; j++) {
        if (biz(i).staff[j] < 1 && S.cash + 1e-9 >= hcost(i, j)) {
          S.selected = i;
          transact('hire', j);
        }
      }
    }
    for (let i = 1; i <= maxIndex; i++) {
      if (!biz(i).owned && biz(i - 1).owned && full(biz(i - 1)) && S.cash + 1e-9 >= D[i].cost) {
        S.selected = i;
        transact('open');
        if (biz(i).owned) opens.push({ index: i, name: D[i].name, ms: simTime - origin, cash: S.cash, idle: idle() });
      }
    }
    audit('expand');
    if (staffedThrough(maxIndex)) break;
    if (understaffedThrough(maxIndex)) {
      simTime += TICK;
      advance(simTime);
      continue;
    }
    const next = unmetCost(maxIndex);
    if (!next) throw new Error('no unmet cost before business ' + maxIndex);
    if (S.cash + 1e-8 >= next.cost) throw new Error('affordable ' + next.kind + ' ' + next.cost + ' not taken, cash ' + S.cash);
    idleUntil(next.cost);
  }
  return { ms: simTime - origin, opens: opens, snap: snap(), idle: idle(), cash: S.cash, earned: S.earned };
}

function buyUse(estate, use) {
  const buy = parcelCost(estate, 'buy');
  const develop = parcelCost(estate, use);
  const cash0 = S.cash;
  parcel(estate, 'buy');
  assert.equal(S.city.land[estate][0], 1);
  parcel(estate, use);
  assert.equal(S.city.land[estate][0], use === 'rent' ? 2 : 3);
  return { buy: buy, develop: develop, spent: cash0 - S.cash };
}

function horizon(raw, ms) {
  restore(raw);
  const earned0 = S.earned;
  const rental0 = S.city.rental;
  const claimed0 = S.claimed.slice();
  advanceBy(ms);
  return {
    cash: S.cash,
    earned: S.earned - earned0,
    rental: S.city.rental - rental0,
    idle: idle(),
    claimed: S.claimed.slice(),
    claimedSame: claimed0.join(',') === S.claimed.join(',')
  };
}

function payback(bought, control, cost) {
  function net(ms) {
    const b = horizon(bought, ms);
    const c = horizon(control, ms);
    return { net: (b.earned - c.earned) + (b.rental - c.rental), claimedSame: b.claimedSame && c.claimedSame && b.claimed.join(',') === c.claimed.join(',') };
  }
  let lo = 0;
  let hi = 1000;
  while (net(hi).net + 1e-6 < cost) {
    hi *= 2;
    if (hi > 400 * 24 * 3600 * 1000) throw new Error('no payback for cost ' + cost);
  }
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (net(mid).net + 1e-6 >= cost) hi = mid;
    else lo = mid;
  }
  const at = net(hi);
  const before = hi > 0 ? net(hi - 1) : { net: 0 };
  return { ms: hi, net: at.net, netBefore: before.net, claimedSame: at.claimedSame, cost: cost };
}

function branchUse(raw, estate, use) {
  restore(raw);
  assert(S.cash + 1e-8 >= parcelCost(estate, 'buy') + parcelCost(estate, use), 'cannot afford ' + use);
  const deal = buyUse(estate, use);
  const bought = snap();
  restore(raw);
  const control = snap();
  restore(bought);
  const rate = idle();
  restore(control);
  const baseRate = idle();
  const back = payback(bought, control, deal.spent);
  const later = horizon(bought, MIN30);
  const baseLater = horizon(control, MIN30);
  return {
    use: use,
    buy: deal.buy,
    develop: deal.develop,
    spent: deal.spent,
    income: rate,
    baseIncome: baseRate,
    incremental: rate - baseRate,
    payback: back,
    at30: later,
    control30: baseLater,
    net30: (later.earned - baseLater.earned) + (later.rental - baseLater.rental) - deal.spent
  };
}

function waitForCash(raw, amount) {
  restore(raw);
  const origin = simTime;
  idleUntil(amount);
  return { ms: simTime - origin, snap: snap(), cash: S.cash, idle: idle() };
}

function facilityPair(raw, estate) {
  const buy = parcelCost(estate, 'buy');
  const rent = parcelCost(estate, 'rent');
  const supplyCost = parcelCost(estate, 'supply');
  const ready = waitForCash(raw, buy + supplyCost);
  const rentBranch = branchUse(ready.snap, estate, 'rent');
  const supplyBranch = branchUse(ready.snap, estate, 'supply');
  restore(ready.snap);
  const businesses = [];
  for (let i = 0; i < 7; i++) if (biz(i).owned) businesses.push({ index: i, name: D[i].name, profit: calc(i).profit, price: calc(i).price, flow: calc(i).flow });
  return {
    estate: estates[estate][0],
    index: estate,
    serves: [D[estates[estate][3]].name, D[estates[estate][4]].name],
    waitMs: ready.ms,
    listedRent: estates[estate][2],
    businesses: businesses,
    rent: rentBranch,
    supply: supplyBranch
  };
}

function equalizeOrchardRent(early) {
  const saved = estates[0][2];
  restore(early.readySnap);
  const dealRent = buyUse(0, 'rent');
  const rentSnap = snap();
  restore(early.readySnap);
  const control = snap();
  const target = early.pair.supply.payback.ms;
  function pb(rate) {
    estates[0][2] = rate;
    const result = payback(rentSnap, control, dealRent.spent);
    estates[0][2] = saved;
    return result.ms;
  }
  let lo = 0.01;
  let hi = saved;
  if (pb(saved) > target) {
    hi = saved;
    while (pb(hi) > target) {
      hi *= 2;
      if (hi > 100000) break;
    }
  }
  for (let n = 0; n < 40; n++) {
    const mid = (lo + hi) / 2;
    if (pb(mid) > target) lo = mid;
    else hi = mid;
  }
  const exact = hi;
  const rounded = Math.round(exact * 100) / 100;
  estates[0][2] = rounded;
  const check = payback(rentSnap, control, dealRent.spent);
  const at30 = horizon(rentSnap, MIN30);
  const control30 = horizon(control, MIN30);
  estates[0][2] = saved;
  restore(rentSnap);
  const income = (function () {
    estates[0][2] = rounded;
    const rate = idle();
    estates[0][2] = saved;
    return rate;
  })();
  return {
    targetPaybackMs: target,
    exactRate: exact,
    roundedRate: rounded,
    currentRate: saved,
    resimPaybackMs: check.ms,
    resimNet: check.net,
    resimIncome: income,
    spent: dealRent.spent,
    net30: (at30.earned - control30.earned) + (at30.rental - control30.rental) - dealRent.spent
  };
}

function withSupplyBase(coeff, fn) {
  const impl = supply;
  supply = function (i) {
    let benefit = 0;
    estates.forEach(function (d, j) {
      const kind = S.city.land[j][0];
      const level = S.city.land[j][1];
      if (kind === 3 && (d[3] === i || d[4] === i)) benefit += coeff + 0.025 * level;
    });
    return 1 + benefit;
  };
  try { return fn(); }
  finally { supply = impl; }
}

if (ANCHOR_ONLY) {
  report = { anchor: openingAnchor() };
} else {
  assert.equal(parcelCost(0, 'buy'), 240);
  assert.equal(parcelCost(0, 'rent'), 192);
  assert.equal(parcelCost(0, 'supply'), 312);
  assert.equal(D[1].cost, 650);
  assert.equal(hcost(0, 0), 30);
  assert.equal(hcost(0, 1), 55);
  assert.equal(hcost(0, 2), 80);
  const fresh = snap();
  const anchor = openingAnchor();
  restore(fresh);
  const readmeRent = runPathWithSnaps({ name: 'readme-rent', contract: true, research: true, parcel: 'rent', parcelBeforeShop: true });
  restore(fresh);
  const readmeSupply = runPathWithSnaps({ name: 'readme-supply', contract: true, research: true, parcel: 'supply', parcelBeforeShop: true });
  restore(fresh);
  const shopFirst = runPathWithSnaps({ name: 'shop-first', contract: true, research: true, parcel: 'rent', parcelBeforeShop: false });
  restore(fresh);
  const shopThenParcel = runPathWithSnaps({ name: 'shop-then-parcel', contract: true, research: true, parcel: 'rent', deferParcel: true, parcelBeforeShop: false });
  restore(fresh);
  const undivided = runPathWithSnaps({ name: 'undivided-shop', contract: false, research: false, parcel: null, shop: true });
  restore(fresh);
  const idleRent = runPathWithSnaps({ name: 'idle-rent', contract: false, research: false, parcel: 'rent', parcelBeforeShop: true });
  const staffed = idleRent.snaps.hire3;
  if (!staffed) throw new Error('missing hire3 snapshot');
  const clicks = clickProbe(staffed);
  const proof = jumpProof(staffed);
  const pricing = pricingFrom(staffed);
  const earlyReady = waitForCash(staffed, 240 + 312);
  const early = {
    readySnap: earlyReady.snap,
    waitMs: earlyReady.ms,
    pair: facilityPair(staffed, 0)
  };
  const rentEqual = equalizeOrchardRent(early);
  restore(fresh);
  const pizzaMid = expandThrough(1);
  restore(fresh);
  const harborMid = expandThrough(3);
  restore(fresh);
  const stationMid = expandThrough(5);
  restore(fresh);
  const skylineMid = expandThrough(6);
  const supplyCut = withSupplyBase(0.05, function () {
    return {
      coeff: 0.05,
      keptUpgrade: 0.025,
      cart: facilityPair(staffed, 0),
      both: facilityPair(pizzaMid.snap, 0),
      harbor: facilityPair(harborMid.snap, 1),
      station: facilityPair(stationMid.snap, 2),
      skyline: facilityPair(skylineMid.snap, 3)
    };
  });
  assert(Math.abs(supplyCut.cart.rent.incremental - 1.1) < 1e-6, supplyCut.cart.rent.incremental);
  assert(supplyCut.cart.supply.incremental < supplyCut.cart.rent.incremental, supplyCut.cart.supply.incremental);
  assert(supplyCut.both.supply.incremental > supplyCut.both.rent.incremental, supplyCut.both.supply.incremental);
  restore(fresh);
  const expansion = expandThrough(6);
  const facilities = [0, 1, 2, 3].map(estate => {
    restore(fresh);
    const served = Math.max(estates[estate][3], estates[estate][4]);
    const mid = expandThrough(served);
    const need = parcelCost(estate, 'buy') + parcelCost(estate, 'supply');
    const ready = waitForCash(mid.snap, need);
    return {
      midWaitMs: mid.ms + ready.ms,
      opens: mid.opens,
      pair: facilityPair(mid.snap, estate)
    };
  });
  report = {
    anchor: anchor,
    paths: [readmeRent, readmeSupply, shopFirst, shopThenParcel, undivided, idleRent].map(publicEvents),
    clicks: clicks,
    jumpProof: proof,
    pricing: pricing,
    early: { waitMs: early.waitMs, pair: early.pair },
    rentEqual: rentEqual,
    supplyCut: supplyCut,
    expansion: { ms: expansion.ms, opens: expansion.opens, cash: expansion.cash, idle: expansion.idle, earned: expansion.earned },
    facilities: facilities
  };
}
`;

function run(ctx) {
  vm.runInContext(driver, ctx, { filename: 'balance-driver.js' });
  return ctx.report;
}

function sameAnchor(a, b) {
  assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
}

function finiteWalk(value, label) {
  if (typeof value === 'number') assert(Number.isFinite(value), label);
  else if (Array.isArray(value)) value.forEach((item, i) => finiteWalk(item, label + '[' + i + ']'));
  else if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) finiteWalk(value[key], label + '.' + key);
  }
}

function clock(ms) {
  const sign = ms < 0 ? '-' : '';
  const n = Math.abs(Math.round(ms));
  const minutes = Math.floor(n / 60000);
  const seconds = Math.floor(n % 60000 / 1000);
  const frac = n % 1000;
  return sign + minutes + ':' + String(seconds).padStart(2, '0') + '.' + String(frac).padStart(3, '0');
}
function mins(ms) {
  return (ms / 60000).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
}
function num(n) {
  if (typeof n !== 'number') return String(n);
  if (!Number.isFinite(n)) return String(n);
  const rounded = Math.round(n * 1000000) / 1000000;
  return String(rounded);
}
function money(n) {
  const sign = n < 0 ? '-' : '';
  const v = Math.abs(n);
  if (v >= 100) return sign + '$' + (Math.round(v * 100) / 100).toFixed(2);
  return sign + '$' + num(v);
}
function pad(s, width) {
  s = String(s);
  return s.length >= width ? s : s + ' '.repeat(width - s.length);
}
function table(headers, rows) {
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map(r => String(r[i]).length)));
  const line = cells => cells.map((c, i) => pad(c, widths[i])).join('  ');
  console.log(line(headers));
  console.log(widths.map(w => '-'.repeat(w)).join('  '));
  for (const row of rows) console.log(line(row));
}
function ev(path, name) {
  return path.events.find(e => e.name === name);
}

function reproduce(report) {
  const ctx = boot(true);
  ctx.ANCHOR_ONLY = false;
  const again = run(ctx);
  const strip = value => JSON.parse(JSON.stringify(value));
  assert.deepEqual(strip(again.anchor), strip(report.anchor));
  assert.deepEqual(strip(again.paths), strip(report.paths));
  assert.deepEqual(strip(again.pricing), strip(report.pricing));
  assert.deepEqual(strip(again.early.pair), strip(report.early.pair));
  assert.deepEqual(strip(again.rentEqual), strip(report.rentEqual));
}

function main() {
  const ui = boot(false);
  ui.ANCHOR_ONLY = true;
  const withUi = run(ui);
  const stub = boot(true);
  stub.ANCHOR_ONLY = true;
  const withStub = run(stub);
  sameAnchor(withUi.anchor, withStub.anchor);

  const ctx = boot(true);
  const report = run(ctx);
  assert.deepEqual(report.anchor.hire1Ms, 0);
  assert.equal(report.anchor.cashAfterSale, 30);
  assert.equal(report.anchor.cashAfterHire1, 35);
  assert.ok(report.anchor.hire2Ms > report.anchor.hire1Ms);
  assert.ok(report.anchor.hire3Ms > report.anchor.hire2Ms);
  assert.equal(report.anchor.staff.join(','), '1,1,1');

  const rent = report.paths.find(p => p.name === 'readme-rent');
  const supply = report.paths.find(p => p.name === 'readme-supply');
  const shop = report.paths.find(p => p.name === 'shop-first');
  const plain = report.paths.find(p => p.name === 'undivided-shop');
  for (const path of report.paths) {
    assert.equal(ev(path, 'hire1').ms, 0);
    assert.equal(ev(path, 'hire1').cash, 35);
    assert.equal(ev(path, 'hire2').ms, ev(rent, 'hire2').ms);
    assert.equal(ev(path, 'hire3').ms, ev(rent, 'hire3').ms);
  }
  assert.ok(ev(rent, 'parcel-built').ms > ev(rent, 'hire3').ms);
  assert.ok(ev(rent, 'second-store').ms >= ev(rent, 'parcel-built').ms);
  assert.equal(ev(rent, 'parcel-built').use, 'rent');
  assert.equal(ev(supply, 'parcel-built').use, 'supply');
  assert.ok(ev(plain, 'second-store').ms <= ev(rent, 'second-store').ms);
  const markets = JSON.parse(JSON.stringify(report.pricing[0].phases.map(phase => phase.market))).sort();
  assert.deepEqual(markets, ['Normal trading', 'Quieter streets', 'Rival clearance', 'Rival coupons']);

  for (const mode of report.pricing) {
    for (const phase of mode.phases) {
      if (mode.mode === 'Standard') {
        const tol = 1e-4 * Math.max(1, Math.abs(phase.forecastProfit));
        assert.ok(Math.abs(phase.actualProfit - phase.forecastProfit) <= tol, mode.mode + ' phase ' + phase.phase + ' ' + phase.actualProfit + ' vs ' + phase.forecastProfit);
      }
    }
  }
  finiteWalk(report, 'report');
  reproduce(report);

  console.log('Main Street • Empire Edition balance');
  console.log('Normal play speed is 1 game millisecond = 1 real millisecond. The live loop is 250ms, and there is no faster clock.');
  console.log('Opening play presses grind, brew and serve once per tick. No cash was assigned by the harness.');
  console.log('');
  table(
    ['Milestone', 'Path', 'Game clock', 'Real minutes', 'Cash after', 'Idle $/s'],
    [
      ['Hire 1', 'all', clock(ev(rent, 'hire1').ms), mins(ev(rent, 'hire1').ms), money(ev(rent, 'hire1').cash), num(ev(rent, 'hire1').idle)],
      ['Hire 2', 'all', clock(ev(rent, 'hire2').ms), mins(ev(rent, 'hire2').ms), money(ev(rent, 'hire2').cash), num(ev(rent, 'hire2').idle)],
      ['Hire 3', 'all', clock(ev(rent, 'hire3').ms), mins(ev(rent, 'hire3').ms), money(ev(rent, 'hire3').cash), num(ev(rent, 'hire3').idle)],
      ['First parcel (rent)', 'readme-rent', clock(ev(rent, 'parcel-built').ms), mins(ev(rent, 'parcel-built').ms), money(ev(rent, 'parcel-built').cash), num(ev(rent, 'parcel-built').idle)],
      ['First parcel (supply)', 'readme-supply', clock(ev(supply, 'parcel-built').ms), mins(ev(supply, 'parcel-built').ms), money(ev(supply, 'parcel-built').cash), num(ev(supply, 'parcel-built').idle)],
      ['Second storefront', 'readme-rent', clock(ev(rent, 'second-store').ms), mins(ev(rent, 'second-store').ms), money(ev(rent, 'second-store').cash), num(ev(rent, 'second-store').idle)],
      ['Second storefront', 'readme-supply', clock(ev(supply, 'second-store').ms), mins(ev(supply, 'second-store').ms), money(ev(supply, 'second-store').cash), num(ev(supply, 'second-store').idle)],
      ['Second storefront', 'shop-first', clock(ev(shop, 'second-store').ms), mins(ev(shop, 'second-store').ms), money(ev(shop, 'second-store').cash), num(ev(shop, 'second-store').idle)],
      ['Second storefront', 'shop then parcel', clock(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'second-store').ms), mins(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'second-store').ms), money(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'second-store').cash), num(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'second-store').idle)],
      ['Parcel after shop', 'shop then parcel', clock(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'parcel-built').ms), mins(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'parcel-built').ms), money(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'parcel-built').cash), num(ev(report.paths.find(p => p.name === 'shop-then-parcel'), 'parcel-built').idle)],
      ['Second storefront', 'no contract, no parcel', clock(ev(plain, 'second-store').ms), mins(ev(plain, 'second-store').ms), money(ev(plain, 'second-store').cash), num(ev(plain, 'second-store').idle)]
    ]
  );
  console.log('');
  console.log('Pricing, one full rival cycle (480 game seconds) from the hired coffee cart, standard staff, no parcel.');
  const priceRows = [];
  for (const mode of report.pricing) {
    for (const phase of mode.phases) {
      priceRows.push([
        mode.mode,
        phase.market,
        num(phase.forecastDemand),
        num(phase.forecastFlow),
        num(phase.forecastProfit),
        num(phase.actualSold),
        num(phase.actualProfit),
        num(phase.actualProfit - phase.forecastProfit)
      ]);
    }
    priceRows.push([
      mode.mode,
      'cycle',
      '',
      '',
      '',
      num(mode.cycle.actualSold),
      num(mode.cycle.actualProfit),
      ''
    ]);
    priceRows.push([
      mode.mode,
      'active cycle',
      num(mode.active.forecastDemand),
      num(mode.active.forecastFlow),
      num(mode.active.forecastProfit),
      num(mode.active.actualSold),
      num(mode.active.actualProfit),
      num(mode.active.actualProfit - mode.active.forecastProfit)
    ]);
  }
  table(
    ['Strategy', 'Window', 'Forecast demand', 'Forecast flow', 'Forecast $/s', 'Actual sales/s', 'Actual $/s', 'Actual-forecast'],
    priceRows
  );
  console.log('');
  console.log('Supply facilities versus rental income. Payback is operating income plus rent, measured against an unsold twin.');
  const facilityRows = [];
  function addPair(label, pair) {
    for (const arm of [pair.rent, pair.supply]) {
      facilityRows.push([
        label,
        pair.estate,
        arm.use,
        money(arm.spent),
        num(arm.income),
        num(arm.incremental),
        clock(arm.payback.ms),
        mins(arm.payback.ms),
        money(arm.net30)
      ]);
    }
  }
  addPair('first afford', report.early.pair);
  for (const row of report.facilities) addPair('served shops', row.pair);
  table(
    ['When', 'Parcel', 'Use', 'Cost', 'Income $/s', 'Incremental $/s', 'Payback', 'Payback min', '30-min net'],
    facilityRows
  );
  console.log('');
  console.log('Tuned supply bonus 0.05 + 0.025 * level, measured on the real sale loop:');
  for (const row of [
    ['coffee only', report.supplyCut.cart],
    ['coffee and pizza', report.supplyCut.both],
    ['Harbor served shops', report.supplyCut.harbor],
    ['Station served shops', report.supplyCut.station],
    ['Skyline served shops', report.supplyCut.skyline]
  ]) {
    console.log('  ' + row[0] + ' rent incremental ' + num(row[1].rent.incremental) + '/s, payback ' + clock(row[1].rent.payback.ms) + ', 30-min net ' + money(row[1].rent.net30));
    console.log('  ' + row[0] + ' supply incremental ' + num(row[1].supply.incremental) + '/s, payback ' + clock(row[1].supply.payback.ms) + ', 30-min net ' + money(row[1].supply.net30));
  }
  console.log('Orchard rent that matches current supply payback on the first-afford cart: exact ' + num(report.rentEqual.exactRate) + '/s, rounded ' + num(report.rentEqual.roundedRate) + '/s.');
  console.log('Resimulated rounded rent payback ' + clock(report.rentEqual.resimPaybackMs) + ' (' + mins(report.rentEqual.resimPaybackMs) + ' min), 30-min net ' + money(report.rentEqual.net30) + '.');
  console.log('Expansion to all seven firms, one worker per role, no parcels: ' + clock(report.expansion.ms) + ', idle ' + num(report.expansion.idle) + '/s.');
  for (const open of report.expansion.opens) {
    console.log('  open ' + open.name + ' at ' + clock(open.ms) + ' (' + mins(open.ms) + ' min), idle ' + num(open.idle) + '/s, cash ' + money(open.cash));
  }
  console.log('Click probe 20s after hire 3: idle cash ' + money(report.clicks.idleCash) + ', active cash ' + money(report.clicks.activeCash) + '.');
  console.log('Jump proof 10s: tick ' + num(report.jumpProof.ticked) + ', jump ' + num(report.jumpProof.jumped) + ', rate*time ' + num(report.jumpProof.expected) + '.');
  console.log('---BALANCE-JSON---');
  console.log(JSON.stringify(report));
  console.log('---END-BALANCE-JSON---');
}

main();

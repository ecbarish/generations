// CITY-DEPTH-1 checks. Loaded by tests/run.cjs after the original scenarios.
{
assert.equal(typeof placeBid, 'function');
assert.equal(typeof openStaffEvent, 'function');
assert.equal(typeof exitEmpire, 'function');
assert.equal(typeof parcelPair, 'function');

S.cash = 1e12;
selectShop(0);
if (!full(biz(0))) {
  for (let j = 0; j < 3; j++) if (!biz(0).staff[j]) transact('hire', j);
}
assert(full(biz(0)));

// First standing order stays uncontested so the opening clock holds.
S.won = 0;
S.order = null;
board();
assert(!contestedBoard());
accept(0);
assert(S.order);
assert.equal(S.order.contested, false);
S.order = null;

// Later desk orders show a rival and three stances with distinct trade-offs.
S.won = 1;
board();
assert(contestedBoard());
const hold = dressedOffer(offers[0], false, 'hold');
const under = dressedOffer(offers[0], false, 'undercut');
const volume = dressedOffer(offers[0], false, 'volume');
assert(under.reward < hold.reward);
assert(volume.reward > hold.reward);
assert(volume.qty > hold.qty);
assert(bidOdds(0, false, 'undercut') > bidOdds(0, false, 'hold'));
assert($('dlg').innerHTML.includes(rivals[0]));
assert($('dlg').innerHTML.includes('Hold Margin'));
assert($('dlg').innerHTML.includes('Undercut Margin'));
assert($('dlg').innerHTML.includes('Rush / Volume Guarantee'));
assert($('dlg').innerHTML.includes('Win chance'));
assert($('dlg').innerHTML.includes('expected value'));
assert($('dlg').innerHTML.includes('Margin versus volume'));

// Force a lost bid, then a won bid.
biz(0).wonRival = false;
biz(0).loyalty = 0;
biz(0).marketing = 0;
S.reputation = 0;
let lost = false, wonBid = false;
for (let n = 0; n < 40 && !(lost && wonBid); n++) {
  S.won = 1 + n;
  S.order = null;
  board();
  if (!bidWins(0, false, 'hold')) {
    placeBid(0, 'hold');
    assert(!S.order);
    assert(S.news[0].includes(rivals[0]));
    lost = true;
  } else {
    placeBid(0, 'undercut');
    if (S.order) {
      assert(S.order.contested);
      assert(S.order.reward > 0);
      wonBid = true;
      const before = S.cash;
      const reward = S.order.reward;
      S.order.done = S.order.qty;
      sell(0, 1, calc(0).price);
      assert(!S.order);
      assert(S.cash >= before + reward);
      assert(S.reputation >= 1);
    }
  }
}
assert(lost);
assert(wonBid);

// Named staff event with three readable choices.
S.event = null;
S.eventReady = 0;
S.won = Math.max(1, S.won);
maybeStaffEvent();
assert(S.event);
openStaffEvent();
assert($('dlg').innerHTML.includes(biz(S.event.i).people[S.event.j][S.event.k].name));
assert($('dlg').innerHTML.includes('primary'));
const eventWho = { i: S.event.i, j: S.event.j, k: S.event.k, uid: S.event.uid };
const sparkBefore = biz(eventWho.i).people[eventWho.j][eventWho.k].spark || 0;
S.cash = 1e12;
resolveStaffEvent(0);
assert(!S.event);
assert((biz(eventWho.i).people[eventWho.j][eventWho.k].spark || 0) >= sparkBefore);

// Parcel specialization stays off the tuned supply baseline until both firms are open.
S.city.land[0] = [3, 0];
S.parcelSpec[0] = 0;
near(supply(0), 1.05);
assert.equal(parcelPair(0), 0);
S.parcelSpec[0] = 1;
const pizzaWasOwned = biz(1).owned;
biz(1).owned = false;
assert.equal(parcelPair(0), 0);
near(supply(0), 1.05);
biz(1).owned = true;
assert(parcelPair(0) >= .015);
biz(1).owned = pizzaWasOwned || true;

// Rival pressure, negotiate, buyout.
selectShop(0);
biz(0).sold = 50;
biz(0).loyalty = 2;
biz(0).wonRival = false;
biz(0).deal = 0;
assert(rivalPressureOpen(0));
pressureRival(0);
assert(biz(0).pressureUntil > now());
assert(rivalTalkOpen(0));
negotiateRival(0);
assert.equal(biz(0).deal, 2);
compete(0, true);
assert(biz(0).wonRival);
assert.equal(marketShare(0), 1);

// Three exit paths grant different comeback perks.
S.earned = 1e7;
S.city.wallet = 1234;
const wallet = S.city.wallet;
exitEmpire('franchise');
assert.equal(S.legacy, 'franchise');
assert.equal(S.biz[0].marketing, 1);
assert.equal(S.city.wallet, wallet);
S.earned = 1e7;
exitEmpire('family');
assert.equal(S.legacy, 'family');
assert.equal(S.cash, 400);
S.earned = 1e7;
exitEmpire('sale');
assert.equal(S.legacy, 'sale');
assert(S.prestige > 0);
assert.equal(read(JSON.stringify(S)).legacy, 'sale');

// An incoming bid must never replace an accepted order or pay a partner quota early.
S.cash = 1e12;
biz(1).owned = true;
S.won = 2;
S.order = {
  i: 0,
  qty: 10,
  reward: 100,
  stars: 2,
  done: 10,
  end: 0,
  partner: { i: 1, qty: 8, done: 3 }
};
const held = JSON.stringify(S.order);
offers = [offer(0, false), offer(0, true)];
placeBid(0, 'undercut');
assert.equal(JSON.stringify(S.order), held);
accept(0);
assert.equal(JSON.stringify(S.order), held);
const starsBefore = S.stars, cashBefore = S.cash, wonBefore = S.won;
sell(0, 5, 1);
assert(S.order);
assert.equal(S.order.done, 10);
assert.equal(S.stars, starsBefore);
sell(1, 5, 1);
assert.equal(S.order, null);
assert.equal(S.stars, starsBefore + 2);
assert.equal(S.won, wonBefore + 1);
assert(S.cash > cashBefore);

// CITY-DEPTH-2: departed staff never fire or resolve events, including reload.
S.cash = 1e12;
S.won = Math.max(2, S.won);
S.event = null;
S.eventReady = 0;
S.eventHist = { worker: '', type: '' };
S.departed = [];
if (!full(biz(0))) {
  for (let j = 0; j < 3; j++) if (!biz(0).staff[j]) transact('hire', j);
}
syncTeam(0);
const gone = biz(0).people[0][0];
const goneUid = gone.uid;
const goneName = gone.name;
S.event = { id: 'burnout', i: 0, j: 0, k: 0, uid: goneUid };
openStaffEvent();
assert($('dlg').innerHTML.includes('Send them home early'));
resolveStaffEvent(2);
assert(!S.event);
assert(!biz(0).people[0].some((p)=>p.uid === goneUid));
assert(S.departed.includes(goneUid));
S.eventReady = 0;
maybeStaffEvent();
if (S.event) {
  assert.notEqual(S.event.uid, goneUid);
  const live = workerAt(S.event);
  assert(live);
  assert.notEqual(live.p.name + live.p.uid, goneName + goneUid);
}
S.event = { id: 'cross', i: 0, j: 0, k: 0, uid: goneUid };
resolveStaffEvent(0);
assert(!workerAt({ i: 0, j: 0, k: 0, uid: goneUid }));
assert(!S.event || S.event.uid !== goneUid);
const persisted = JSON.parse(JSON.stringify(S));
persisted.event = { id: 'burnout', i: 0, j: 0, k: 0, uid: goneUid };
if (!persisted.departed.includes(goneUid)) persisted.departed.push(goneUid);
const loaded = read(JSON.stringify(persisted));
assert.equal(loaded.event, null);
S = loaded;
S.eventReady = 0;
maybeStaffEvent();
assert(!S.event || S.event.uid !== goneUid);
paintStaffCue();
assert(!S.event || S.event.uid !== goneUid);

// Staff and event-type rotation across owned businesses.
S.cash = 1e12;
biz(1).owned = true;
for (let j = 0; j < 3; j++) if (!biz(1).staff[j]) {
  biz(1).staff[j] = 1;
}
syncTeam(0);
syncTeam(1);
if (!full(biz(0))) {
  for (let j = 0; j < 3; j++) if (!biz(0).staff[j]) transact('hire', j);
}
S.event = null;
S.eventReady = 0;
S.eventHist = { worker: '', type: '' };
S.eventTurn = 0;
S.won = Math.max(2, S.won);
const seenWorkers = [];
const seenTypes = [];
for (let n = 0; n < 6; n++) {
  S.event = null;
  S.eventReady = 0;
  maybeStaffEvent();
  assert(S.event);
  const live = workerAt(S.event);
  assert(live);
  seenWorkers.push(S.event.uid);
  seenTypes.push(S.event.id);
  S.cash = 1e12;
  const spec = staffEventSpec();
  const safe = spec.choices.findIndex((choice)=>choice[1] !== 'promote' && choice[1] !== 'leave');
  resolveStaffEvent(safe < 0 ? 0 : safe);
  assert(!S.event);
}
for (let n = 1; n < seenWorkers.length; n++) {
  if (activeStaff().length > 1) assert.notEqual(seenWorkers[n], seenWorkers[n - 1]);
  assert.notEqual(seenTypes[n], seenTypes[n - 1]);
}
assert(seenWorkers.some((uid)=>biz(0).people.flat().some((p)=>p.uid === uid) || biz(1).people.flat().some((p)=>p.uid === uid)));
assert(new Set(seenWorkers).size >= 2);
assert(biz(1).people.flat().some((p)=>seenWorkers.includes(p.uid)));

// Exact numeric costs and effect sizes on every employee-event choice.
S.event = null;
S.eventReady = 0;
S.eventHist = { worker: '', type: '' };
for (const spec of STAFF_EVENTS) {
  const pool = activeStaff();
  assert(pool.length);
  const who = pool[0];
  S.event = { id: spec.id, i: who.i, j: who.j, k: who.k, uid: who.uid };
  openStaffEvent();
  const html = $('dlg').innerHTML;
  spec.choices.forEach((choice, n)=>{
    const detail = staffChoiceDetail(spec, n, S.event, workerAt(S.event).p);
    assert(html.includes(choice[0]));
    assert(html.includes(detail));
    assert(/\d/.test(detail));
  });
  const before = {
    cash: S.cash,
    spark: workerAt(S.event).p.spark || 0,
    trained: workerAt(S.event).p.trained,
    grade: workerAt(S.event).p.grade,
    reputation: S.reputation || 0,
    staff: biz(S.event.i).staff[S.event.j],
    learnUntil: biz(S.event.i).learnUntil || 0
  };
  const act = spec.choices[0][1];
  S.cash = 1e12;
  const fee = staffFee(S.event.i, S.event.j);
  resolveStaffEvent(0);
  if (act === 'invest') {
    assert(S.cash <= 1e12 - fee + 1e-6);
    assert((S.reputation || 0) >= before.reputation);
  } else if (act === 'promote') {
    assert((S.reputation || 0) >= before.reputation || before.trained <= before.grade);
  }
}

// Rival bid odds/EV preview and early-mid reputation milestone.
S.won = 1;
S.reputation = 0;
S.order = null;
board();
assert(contestedBoard());
const previewHold = bidPreview(0, false, 'hold', offers[0]);
const previewUnder = bidPreview(0, false, 'undercut', offers[0]);
const previewVolume = bidPreview(0, false, 'volume', offers[0]);
assert(previewUnder.odds > previewHold.odds);
assert(previewUnder.dressed.reward < previewHold.dressed.reward);
assert(previewVolume.dressed.reward > previewHold.dressed.reward);
assert(Math.abs(previewHold.ev - previewHold.odds * previewHold.dressed.reward) < 1e-9);
assert($('dlg').innerHTML.includes('Win chance ' + Math.round(previewHold.odds * 100) + '%'));
assert($('dlg').innerHTML.includes('expected value ' + money(previewHold.ev)));
assert($('dlg').innerHTML.includes('Margin versus volume'));
assert.equal(shopOpenCost(1), D[1].cost);
S.reputation = 2;
assert.equal(shopOpenCost(1), ceil(D[1].cost * .96));
assert(streetStanding().name.includes('Neighborhood'));
S.reputation = 3;
const buyoutFull = ceil(D[0].price * (220 + 35 * 0) * (1 + .25 * biz(0).level));
assert.equal(acquisition(0), ceil(buyoutFull * .95));
S.reputation = 4;
assert.equal(shopOpenCost(2), ceil(D[2].cost * .96));
S.reputation = 0;
assert.equal(D[1].cost, 650);
}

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
const sparkBefore = biz(0).people[0][0].spark || 0;
S.cash = 1e12;
resolveStaffEvent(0);
assert(!S.event);
assert((biz(0).people[0][0].spark || 0) >= sparkBefore);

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
}

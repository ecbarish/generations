// CITY-DEPTH-2: contested contracts, named staff moments, parcel pairing,
// rival pressure, and distinct empire exits. Opening contracts stay
// uncontested so the first standing order still pays on the tuned clock.
const BID_STANCES = {
    hold: {
        name: 'Hold Margin',
        blurb: 'Keep the full payout. The rival has a better chance to steal the order.'
    },
    undercut: {
        name: 'Undercut Margin',
        blurb: 'Take 72% of the posted payout and a much stronger chance to win the bid.'
    },
    volume: {
        name: 'Rush / Volume Guarantee',
        blurb: 'Promise a larger quota on a tighter clock for a premium payout and reputation.'
    }
};
const STAFF_EVENTS = [
    {
        id: 'idea',
        title: 'Signature product idea',
        line: (p, d)=>p.name + ' wants to put a house special on the ' + d.name + ' menu.',
        choices: [
            ['Fund the trial', 'invest'],
            ['Ask for a cheaper trial', 'thrift'],
            ['Pass for now', 'pass']
        ]
    },
    {
        id: 'cross',
        title: 'Cross-training request',
        line: (p, d)=>p.name + ' asked to learn the next station at ' + d.name + '.',
        choices: [
            ['Pay for cross-training', 'invest'],
            ['Trade a quieter shift', 'shift'],
            ['Keep them on station', 'pass']
        ]
    },
    {
        id: 'poach',
        title: 'Rival poaching offer',
        line: (p, d)=>rivals[S.selected] + ' offered ' + p.name + ' a richer seat across the street.',
        choices: [
            ['Match with a bonus', 'invest'],
            ['Promote on the spot', 'promote'],
            ['Wish them well', 'leave']
        ]
    },
    {
        id: 'burnout',
        title: 'Rush-hour burnout',
        line: (p, d)=>p.name + ' is dragging after a hard rush at ' + d.name + '.',
        choices: [
            ['Give a paid break', 'invest'],
            ['Push through the rush', 'push'],
            ['Send them home early', 'leave']
        ]
    },
    {
        id: 'lead',
        title: 'Shift-lead promotion',
        line: (p, d)=>p.name + ' is ready to run a shift at ' + d.name + '.',
        choices: [
            ['Promote now', 'promote'],
            ['Pay for one more lesson', 'invest'],
            ['Hold the title', 'pass']
        ]
    }
];
function parcelPair(i) {
    if (!S.parcelSpec) return 0;
    let bonus = 0;
    estates.forEach((d, j)=>{
        if (S.city.land[j][0] === 3 && S.parcelSpec[j] && biz(d[3]).owned && biz(d[4]).owned && (d[3] === i || d[4] === i)) bonus += .015;
    });
    return bonus;
}
function contestedBoard() {
    return S.won >= 1;
}
function rivalBidStance(i, rush) {
    return [
        'Patient margin',
        'Aggressive undercut',
        'Volume push'
    ][(S.won + i + (rush ? 2 : 0) + S.cycle) % 3];
}
function bidOdds(i, rush, stance) {
    if (!contestedBoard() || biz(i).wonRival) return 1;
    let odds = stance === 'undercut' ? .78 : stance === 'volume' ? .58 : .46;
    odds += .04 * biz(i).loyalty + .03 * biz(i).marketing + .02 * (S.reputation || 0);
    if (biz(i).deal >= 2) odds += .08;
    if (biz(i).pressureUntil > now()) odds += .05;
    return min(.95, max(.18, odds));
}
function bidWins(i, rush, stance) {
    if (bidOdds(i, rush, stance) >= 1) return true;
    const seed = (S.won * 17 + i * 13 + (rush ? 5 : 0) + stance.length * 3 + S.cycle * 7 + (S.reputation || 0)) % 100;
    return seed < bidOdds(i, rush, stance) * 100;
}
function dressedOffer(base, rush, stance) {
    const o = {
        ...base,
        stance: stance || 'hold',
        contested: contestedBoard() && !biz(base.i).wonRival,
        rival: rivals[base.i],
        rivalStance: rivalBidStance(base.i, rush)
    };
    if (stance === 'undercut') o.reward = ceil(o.reward * .72);
    if (stance === 'volume') {
        o.qty = ceil(o.qty * 1.22);
        o.reward = ceil(o.reward * 1.45);
        o.stars = rush ? 3 : 2;
        o.volume = true;
    }
    return o;
}
function shopOpenCost(i) {
    const base = D[i].cost;
    if (i === 1 && (S.reputation || 0) >= 2) return ceil(base * .96);
    if (i === 2 && (S.reputation || 0) >= 4) return ceil(base * .96);
    return base;
}
function streetStanding() {
    const r = S.reputation || 0;
    if (r >= 4) return {
        name: 'Third-storefront pull',
        detail: 'Street reputation ' + r + '/12. Auto Garage opens 4% cheaper, rival buyouts cost 5% less, and demand stays +' + r + '%.'
    };
    if (r >= 3) return {
        name: 'Rival respect',
        detail: 'Street reputation ' + r + '/12. Rival buyouts cost 5% less. Next: Auto Garage opens 4% cheaper at reputation 4.'
    };
    if (r >= 2) return {
        name: 'Neighborhood name',
        detail: 'Street reputation ' + r + '/12. Pizza Shop opens 4% cheaper. Next: rival buyouts cost 5% less at reputation 3.'
    };
    if (r >= 1) return {
        name: 'Street regulars',
        detail: 'Street reputation ' + r + '/12. Demand is +' + r + '%. Next: Pizza Shop opens 4% cheaper at reputation 2.'
    };
    return {
        name: 'New on the street',
        detail: 'Win a contested contract or handle a staff moment well to earn street reputation. Reputation 2 makes Pizza Shop 4% cheaper.'
    };
}
function streetStandingLine() {
    return '<p>' + streetStanding().detail + '</p>';
}
function bidPreview(i, rush, stance, raw) {
    const dressed = dressedOffer(raw, rush, stance);
    const odds = bidOdds(i, rush, stance);
    return {
        dressed,
        odds,
        ev: odds * dressed.reward,
        margin: stance === 'undercut' ? 72 : stance === 'volume' ? 145 : 100
    };
}
function bidCard(v, j, rush) {
    const i = v.i, contested = contestedBoard() && !biz(i).wonRival;
    const rivalLine = contested ? '<p><b>' + rivals[i] + '</b> is bidding with a ' + rivalBidStance(i, rush).toLowerCase() + '.</p>' : '<p>No rival is contesting this first desk order.</p>';
    const hold = bidPreview(i, rush, 'hold', v), under = bidPreview(i, rush, 'undercut', v), volume = bidPreview(i, rush, 'volume', v);
    const compare = contested ? '<p>Margin versus volume: Hold keeps ' + money(hold.dressed.reward) + ' at ' + Math.round(hold.odds * 100) + '% (EV ' + money(hold.ev) + '). Undercut pays ' + money(under.dressed.reward) + ' at ' + Math.round(under.odds * 100) + '% (EV ' + money(under.ev) + '). Volume asks ' + num(volume.dressed.qty) + ' units for ' + money(volume.dressed.reward) + ' at ' + Math.round(volume.odds * 100) + '% (EV ' + money(volume.ev) + ').</p>' : '';
    const stanceButtons = contested ? Object.keys(BID_STANCES).map((stance)=>{
        const preview = bidPreview(i, rush, stance, v);
        const dressed = preview.dressed;
        const odds = Math.round(preview.odds * 100);
        return '<div class="note compact" style="margin-top:8px"><b>' + BID_STANCES[stance].name + '</b><p>' + BID_STANCES[stance].blurb + '<br>Win chance ' + odds + '% · payout ' + money(dressed.reward) + ' + ' + dressed.stars + ' ★ · expected value ' + money(preview.ev) + '<br>Margin ' + preview.margin + '% of the posted hold payout' + (dressed.volume ? '<br>Quota ' + num(dressed.qty) + ' units' + (rush ? ' · 60 second clock' : ' · 90 second clock') : '') + '</p><button class=primary onclick="placeBid(' + j + ',\'' + stance + '\')">' + BID_STANCES[stance].name + ' · ' + money(dressed.reward) + '</button></div>';
    }).join('') : '<button class="primary" onclick="accept(' + j + ')">Accept · ' + money(v.reward) + ' + ' + v.stars + ' ★</button>';
    return '<div class="note compact" style="margin-top:8px"><b>' + (j ? 'Rush delivery · 75 seconds' : 'Standing order · No deadline') + '</b><p>Sell ' + num(v.qty) + ' units · ' + (j ? 'Need ' + (v.qty / 75).toFixed(2) + '/s' : 'No time pressure') + '<br>Current idle pace ' + calc(i).flow.toFixed(2) + '/s.</p>' + rivalLine + compare + stanceButtons + '</div>';
}
function placeBid(j, stance) {
    advance(now());
    if (S.order) return;
    const rush = !!j, raw = offers[j];
    if (!raw) return;
    const pick = stance || 'hold';
    if (!BID_STANCES[pick]) return;
    if (contestedBoard() && !biz(raw.i).wonRival && !bidWins(raw.i, rush, pick)) {
        log(rivals[raw.i] + ' won the ' + D[raw.i].client + ' bid with a ' + rivalBidStance(raw.i, rush).toLowerCase() + '.');
        toast(rivals[raw.i] + ' took the contract.');
        closeDlg();
        paint();
        save();
        return;
    }
    const o = dressedOffer(raw, rush, pick);
    S.order = {
        ...o,
        done: 0,
        end: o.volume ? now() + (rush ? 60000 : 90000) : rush ? now() + 75000 : 0
    };
    log('Accepted ' + D[o.i].client + ' · ' + o.qty + ' units' + (o.contested ? ' after beating ' + o.rival : ''));
    closeDlg();
    paint();
    save();
}
function departedList() {
    if (!Array.isArray(S.departed)) S.departed = [];
    return S.departed;
}
function isDeparted(uid) {
    return !!(uid && departedList().includes(uid));
}
function markDeparted(uid) {
    if (!uid) return;
    const list = departedList();
    if (!list.includes(uid)) list.push(uid);
    if (list.length > 80) S.departed = list.slice(-80);
}
function workerAt(who) {
    if (!who) return null;
    const b = biz(who.i);
    if (!b || !b.owned || !b.people[who.j]) return null;
    if (who.uid) {
        for (let k = 0; k < b.people[who.j].length; k++) {
            const p = b.people[who.j][k];
            if (p && p.uid === who.uid && !isDeparted(p.uid)) return {
                p,
                k
            };
        }
        return null;
    }
    const p = b.people[who.j][who.k];
    if (!p || isDeparted(p.uid)) return null;
    return {
        p,
        k: who.k
    };
}
function activeStaff() {
    const list = [];
    for (let i = 0; i < 7; i++) {
        if (!biz(i).owned) continue;
        for (const j of range) {
            const crew = biz(i).people[j] || [];
            crew.forEach((p, k)=>{
                if (p && p.uid && !isDeparted(p.uid)) list.push({
                    i,
                    j,
                    k,
                    uid: p.uid,
                    p
                });
            });
        }
    }
    return list;
}
function clearStaffEventIfGone() {
    if (!S.event) return;
    if (!workerAt(S.event)) S.event = null;
}
function dismissStaff(i, j, k) {
    const b = biz(i), p = b && b.people[j] && b.people[j][k];
    if (!p) return null;
    markDeparted(p.uid);
    b.people[j].splice(k, 1);
    b.staff[j] = max(0, b.staff[j] - 1);
    if (S.event && (S.event.uid === p.uid || (S.event.i === i && S.event.j === j && S.event.k === k))) S.event = null;
    clearStaffEventIfGone();
    return p;
}
function firstStaff() {
    return activeStaff()[0] || null;
}
function pickStaffTarget() {
    const pool = activeStaff();
    if (!pool.length) return null;
    const lastWorker = S.eventHist && S.eventHist.worker;
    const rotated = pool.filter((w)=>w.uid !== lastWorker);
    const choices = rotated.length ? rotated : pool;
    return choices[(S.eventTurn || 0) % choices.length];
}
function pickStaffSpec() {
    const lastType = S.eventHist && S.eventHist.type;
    const rotated = STAFF_EVENTS.filter((e)=>e.id !== lastType);
    const choices = rotated.length ? rotated : STAFF_EVENTS;
    return choices[(S.won + S.cycle + (S.eventTurn || 0)) % choices.length];
}
function maybeStaffEvent() {
    clearStaffEventIfGone();
    if (S.event || now() < (S.eventReady || 0) || !full(biz(0)) || S.won < 1) return;
    const who = pickStaffTarget();
    if (!who) return;
    const spec = pickStaffSpec();
    S.event = {
        id: spec.id,
        i: who.i,
        j: who.j,
        k: who.k,
        uid: who.uid
    };
    dirty = true;
}
function staffEventSpec() {
    return STAFF_EVENTS.find((e)=>S.event && e.id === S.event.id);
}
function staffFee(i, j) {
    return ceil(D[i].hire[j] * .8);
}
function staffChoiceDetail(spec, n, who, p) {
    const act = spec.choices[n][1], fee = staffFee(who.i, who.j), half = ceil(fee / 2), sparkNow = p.spark || 0, sparkUp = min(2, sparkNow + 1), sparkDown = max(0, sparkNow - 1), trainUp = p.trained < 3, promoteCost = staffCost(who.i, who.j, p, true), canPromote = !(p.grade >= 2 || p.trained <= p.grade);
    if (act === 'invest') return 'Spend ' + money(fee) + '. Spark ' + sparkNow + ' → ' + sparkUp + ' (+8% output per spark).' + (trainUp ? ' Training ' + p.trained + ' → ' + (p.trained + 1) + ' (+23% base speed).' : ' Training stays ' + p.trained + '/3.') + ' Street reputation +1.';
    if (act === 'thrift') return 'Spend ' + money(half) + '. Spark ' + sparkNow + ' → ' + sparkUp + ' (+8% output per spark). Training stays ' + p.trained + '/3. Street reputation +1.';
    if (act === 'shift') return 'Cash cost $0. ' + D[who.i].name + ' output dips 15% for 20 seconds while they learn. Spark stays ' + sparkNow + '.';
    if (act === 'promote') return canPromote ? 'Spend ' + money(promoteCost) + '. Grade ' + p.grade + ' → ' + (p.grade + 1) + ' (+40% output, higher team pay). Street reputation +1.' : 'Promotion is locked until training exceeds the current grade. No cash is spent.';
    if (act === 'leave') return 'Cash cost $0. ' + p.name + ' leaves ' + D[who.i].name + '. Staff on this station falls by 1 until you hire again. They will not bring another staff event.';
    if (act === 'push') return 'Cash cost $0. Spark ' + sparkNow + ' → ' + sparkDown + (sparkNow ? ' (−8% output from the lost spark).' : ' (already 0).') + ' Street reputation +0.';
    return 'Cash cost $0. Spark stays ' + sparkNow + '. Training stays ' + p.trained + '/3. Grade stays ' + p.grade + '. Street reputation +0.';
}
function paintStaffCue() {
    const cue = $('staffcue');
    if (!cue) return;
    clearStaffEventIfGone();
    const ready = !!(S.event && !$('dlg').open);
    cue.hidden = !ready;
    if (ready) {
        const spec = staffEventSpec(), found = workerAt(S.event);
        cue.textContent = spec && found ? found.p.name + ' · ' + spec.title : 'A staff note is waiting';
    }
}
function openStaffEvent() {
    maybeStaffEvent();
    clearStaffEventIfGone();
    if (!S.event) return;
    const spec = staffEventSpec(), found = workerAt(S.event);
    if (!spec || !found) {
        S.event = null;
        return;
    }
    const who = S.event, p = found.p;
    modal(spec.title, '<p><b>' + p.name + '</b> · ' + D[who.i].roles[who.j] + ' at ' + D[who.i].name + '</p><p>' + spec.line(p, D[who.i]) + '</p>' + spec.choices.map((c, n)=>'<div class="note compact" style="margin-top:8px"><b>' + c[0] + '</b><p>' + staffChoiceDetail(spec, n, who, p) + '</p><button class=primary onclick="resolveStaffEvent(' + n + ')">' + c[0] + '</button></div>').join(''), 'staff');
}
function rememberStaffEvent(who, spec) {
    S.eventHist = {
        worker: who.uid || '',
        type: spec.id
    };
    S.eventTurn = (S.eventTurn || 0) + 1;
}
function grantStaffReputation() {
    S.reputation = min(12, (S.reputation || 0) + 1);
}
function resolveStaffEvent(n) {
    advance(now());
    clearStaffEventIfGone();
    if (!S.event) return;
    const spec = staffEventSpec(), who = S.event, found = workerAt(who);
    if (!spec || !found || !spec.choices[n]) {
        S.event = null;
        return;
    }
    const b = biz(who.i), p = found.p, act = spec.choices[n][1], fee = staffFee(who.i, who.j);
    who.k = found.k;
    if (act === 'invest' || act === 'thrift') {
        const cost = act === 'thrift' ? ceil(fee / 2) : fee;
        if (!spend(cost)) return toast('Need ' + money(cost - S.cash) + ' more.');
        p.spark = min(2, (p.spark || 0) + 1);
        if (p.trained < 3 && act === 'invest') p.trained++;
        grantStaffReputation();
        log(p.name + ' took the ' + spec.title.toLowerCase() + ' and picked up a lasting spark.');
    } else if (act === 'shift') {
        b.learnUntil = now() + 20000;
        log(p.name + ' is cross-training. ' + D[who.i].name + ' output dips 15% for 20 seconds.');
    } else if (act === 'promote') {
        if (p.grade >= 2 || p.trained <= p.grade) {
            toast('They need more training before a promotion.');
            return;
        }
        const cost = staffCost(who.i, who.j, p, true);
        if (!spend(cost)) return toast('Need ' + money(cost - S.cash) + ' more.');
        p.grade++;
        grantStaffReputation();
        log(p.name + ' earned a promotion.');
    } else if (act === 'leave') {
        dismissStaff(who.i, who.j, found.k);
        log(p.name + ' left ' + D[who.i].name + '.');
    } else if (act === 'push') {
        p.spark = max(0, (p.spark || 0) - 1);
        log(p.name + ' pushed through the rush. The spark faded.');
    } else {
        log(p.name + ' stayed on the same plan.');
    }
    rememberStaffEvent(who, spec);
    S.event = null;
    S.eventReady = now() + 45000;
    closeDlg();
    check();
    refresh();
}
function depthTick() {
    if (S.momentumUntil && now() >= S.momentumUntil) S.momentumUntil = 0;
    S.biz.forEach((b)=>{
        if (b.learnUntil && now() >= b.learnUntil) b.learnUntil = 0;
    });
    maybeStaffEvent();
    paintStaffCue();
}
function exitEmpire(path) {
    advance(now());
    let gain = floor(Math.sqrt(S.earned / 1e7));
    if (!gain) return;
    const names = {
        sale: 'Strategic Sale',
        franchise: 'Franchise IPO',
        family: 'Family Holding Company'
    };
    const label = names[path] || names.sale;
    if (!confirm(label + ': sell all firms and start again? Cash, contracts, staff, upgrades and milestones reset. Keep your personal wallet, purchases, completed projects, research, stars and the comeback perk from this exit.')) return;
    const nextLegacy = names[path] ? path : 'sale';
    let points = gain;
    if (nextLegacy === 'franchise') points = max(1, floor(gain * .6));
    if (nextLegacy === 'family') points = max(1, floor(gain * .8));
    const wallet = S.city.wallet, assets = S.city.assets, tech = S.tech, stars = S.stars, won = S.won, built = S.built, cycle = S.cycle + 1, total = S.totalEarned, prestige = S.prestige + points;
    S = {
        ...initial(),
        tech,
        stars,
        won,
        prestige,
        totalEarned: total,
        cycle,
        built,
        legacy: nextLegacy,
        reputation: nextLegacy === 'franchise' ? 2 : 0,
        city: {
            ...founder(),
            wallet,
            assets,
            goal: S.city.goal
        }
    };
    if (nextLegacy === 'franchise') S.biz[0].marketing = 1;
    if (nextLegacy === 'family') S.cash = 400;
    tab = 0;
    last = now();
    log(label + ' • +' + points + ' investor points.');
    closeDlg();
    refresh();
}

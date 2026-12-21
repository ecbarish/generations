// CITY-DEPTH-1: contested contracts, named staff moments, parcel pairing,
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
            ['Fund the trial', 'Spend a training fee. ' + 'They keep a lasting speed spark.', 'invest'],
            ['Ask for a cheaper trial', 'Spend half as much. Morale holds, but the spark is smaller.', 'thrift'],
            ['Pass for now', 'Keep the cash. The idea cools and the shift feels flatter.', 'pass']
        ]
    },
    {
        id: 'cross',
        title: 'Cross-training request',
        line: (p, d)=>p.name + ' asked to learn the next station at ' + d.name + '.',
        choices: [
            ['Pay for cross-training', 'Spend cash now. They work faster on their own job after the lesson.', 'invest'],
            ['Trade a quieter shift', 'No cash cost. Output dips for a short stretch while they learn.', 'shift'],
            ['Keep them on station', 'No disruption. They stay as they are.', 'pass']
        ]
    },
    {
        id: 'poach',
        title: 'Rival poaching offer',
        line: (p, d)=>rivals[S.selected] + ' offered ' + p.name + ' a richer seat across the street.',
        choices: [
            ['Match with a bonus', 'Spend cash to keep them and add a spark.', 'invest'],
            ['Promote on the spot', 'If they are trained, raise their grade instead of paying a bonus.', 'promote'],
            ['Wish them well', 'They leave. You keep the cash and hire again later.', 'leave']
        ]
    },
    {
        id: 'burnout',
        title: 'Rush-hour burnout',
        line: (p, d)=>p.name + ' is dragging after a hard rush at ' + d.name + '.',
        choices: [
            ['Give a paid break', 'Spend a small fee. They return steadier, with a short spark.', 'invest'],
            ['Push through the rush', 'Keep them working. Cash stays, but the spark fades.', 'push'],
            ['Send them home early', 'The station loses this worker until you hire again.', 'leave']
        ]
    },
    {
        id: 'lead',
        title: 'Shift-lead promotion',
        line: (p, d)=>p.name + ' is ready to run a shift at ' + d.name + '.',
        choices: [
            ['Promote now', 'Pay the promotion fee if training allows it.', 'promote'],
            ['Pay for one more lesson', 'Train them first so the later promotion is earned.', 'invest'],
            ['Hold the title', 'Keep the current grade. They stay loyal enough.', 'pass']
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
function bidCard(v, j, rush) {
    const i = v.i, contested = contestedBoard() && !biz(i).wonRival;
    const rivalLine = contested ? '<p><b>' + rivals[i] + '</b> is bidding with a ' + rivalBidStance(i, rush).toLowerCase() + '.</p>' : '<p>No rival is contesting this first desk order.</p>';
    const stanceButtons = contested ? Object.keys(BID_STANCES).map((stance)=>{
        const dressed = dressedOffer(v, rush, stance);
        const odds = Math.round(bidOdds(i, rush, stance) * 100);
        return '<div class="note compact" style="margin-top:8px"><b>' + BID_STANCES[stance].name + '</b><p>' + BID_STANCES[stance].blurb + '<br>Win chance ' + odds + '% · payout ' + money(dressed.reward) + ' + ' + dressed.stars + ' ★' + (dressed.volume ? '<br>Quota ' + num(dressed.qty) + ' units' + (rush ? ' · 60 second clock' : ' · 90 second clock') : '') + '</p><button class=primary onclick="placeBid(' + j + ',\'' + stance + '\')">' + BID_STANCES[stance].name + ' · ' + money(dressed.reward) + '</button></div>';
    }).join('') : '<button class="primary" onclick="accept(' + j + ')">Accept · ' + money(v.reward) + ' + ' + v.stars + ' ★</button>';
    return '<div class="note compact" style="margin-top:8px"><b>' + (j ? 'Rush delivery · 75 seconds' : 'Standing order · No deadline') + '</b><p>Sell ' + num(v.qty) + ' units · ' + (j ? 'Need ' + (v.qty / 75).toFixed(2) + '/s' : 'No time pressure') + '<br>Current idle pace ' + calc(i).flow.toFixed(2) + '/s.</p>' + rivalLine + stanceButtons + '</div>';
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
function firstStaff() {
    for (let i = 0; i < 7; i++) {
        if (!biz(i).owned) continue;
        for (const j of range) {
            if (biz(i).people[j] && biz(i).people[j][0]) return {
                i,
                j,
                k: 0,
                p: biz(i).people[j][0]
            };
        }
    }
    return null;
}
function maybeStaffEvent() {
    if (S.event || now() < (S.eventReady || 0) || !full(biz(0)) || S.won < 1) return;
    const who = firstStaff();
    if (!who) return;
    const spec = STAFF_EVENTS[(S.won + S.cycle + who.i) % STAFF_EVENTS.length];
    S.event = {
        id: spec.id,
        i: who.i,
        j: who.j,
        k: who.k
    };
    dirty = true;
}
function staffEventSpec() {
    return STAFF_EVENTS.find((e)=>S.event && e.id === S.event.id);
}
function paintStaffCue() {
    const cue = $('staffcue');
    if (!cue) return;
    const ready = !!(S.event && !$('dlg').open);
    cue.hidden = !ready;
    if (ready) {
        const spec = staffEventSpec(), who = S.event, p = biz(who.i).people[who.j][who.k];
        cue.textContent = spec && p ? p.name + ' · ' + spec.title : 'A staff note is waiting';
    }
}
function openStaffEvent() {
    maybeStaffEvent();
    if (!S.event) return;
    const spec = staffEventSpec(), who = S.event, b = biz(who.i), p = b.people[who.j] && b.people[who.j][who.k];
    if (!spec || !p) {
        S.event = null;
        return;
    }
    modal(spec.title, '<p><b>' + p.name + '</b> · ' + D[who.i].roles[who.j] + ' at ' + D[who.i].name + '</p><p>' + spec.line(p, D[who.i]) + '</p>' + spec.choices.map((c, n)=>'<div class="note compact" style="margin-top:8px"><b>' + c[0] + '</b><p>' + c[1] + '</p><button class=primary onclick="resolveStaffEvent(' + n + ')">' + c[0] + '</button></div>').join(''), 'staff');
}
function resolveStaffEvent(n) {
    advance(now());
    if (!S.event) return;
    const spec = staffEventSpec(), who = S.event, b = biz(who.i), p = b.people[who.j] && b.people[who.j][who.k];
    if (!spec || !p || !spec.choices[n]) return;
    const act = spec.choices[n][2], fee = ceil(D[who.i].hire[who.j] * .8);
    if (act === 'invest' || act === 'thrift') {
        const cost = act === 'thrift' ? ceil(fee / 2) : fee;
        if (!spend(cost)) return toast('Need ' + money(cost - S.cash) + ' more.');
        p.spark = min(2, (p.spark || 0) + 1);
        if (p.trained < 3 && act === 'invest') p.trained++;
        log(p.name + ' took the ' + spec.title.toLowerCase() + ' and picked up a lasting spark.');
    } else if (act === 'shift') {
        b.pulse = now() + 20000;
        log(p.name + ' is cross-training. The station is slower for a short stretch.');
    } else if (act === 'promote') {
        if (p.grade >= 2 || p.trained <= p.grade) {
            toast('They need more training before a promotion.');
            return;
        }
        const cost = staffCost(who.i, who.j, p, true);
        if (!spend(cost)) return toast('Need ' + money(cost - S.cash) + ' more.');
        p.grade++;
        log(p.name + ' earned a promotion.');
    } else if (act === 'leave') {
        b.people[who.j].splice(who.k, 1);
        b.staff[who.j] = max(0, b.staff[who.j] - 1);
        log(p.name + ' left ' + D[who.i].name + '.');
    } else if (act === 'push') {
        p.spark = max(0, (p.spark || 0) - 1);
        log(p.name + ' pushed through the rush. The spark faded.');
    } else {
        log(p.name + ' stayed on the same plan.');
    }
    S.event = null;
    S.eventReady = now() + 45000;
    closeDlg();
    check();
    refresh();
}
function depthTick() {
    if (S.momentumUntil && now() >= S.momentumUntil) S.momentumUntil = 0;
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
            assets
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

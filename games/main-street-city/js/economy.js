function calc(i, t = now(), mode = biz(i).mode) {
    let b = biz(i), d = D[i], boost = (j)=>b.manager && b.spec === j && b.pulse > t ? 2 : 1;
    let speed = d.speed * b.locations * (1 + .15 * S.tech[0]) * (b.manager ? 1.25 : 1) * (b.manager && b.spec === 0 ? 1.35 : 1) * boost(0) * (b.learnUntil > t ? .85 : 1) * ([
        1,
        3,
        6
    ].includes(i) && link(i - 1) ? 1.25 : 1);
    let rates = range.map((j)=>speed * strength(b, j) * (hasAsset(1) ? 1.1 : 1) * 1.55 ** b.gear[j]), demand = marketShare(i, mode) / .72 * (hasAsset(2) ? 1.15 : 1) * d.speed * b.locations * 1.65 * 1.55 ** b.marketing * [
        1.9,
        1,
        .55
    ][mode] * (1 + .2 * S.tech[1]) * (b.manager && b.spec === 1 ? 1.35 : 1) * boost(1) * ([
        2,
        5
    ].includes(i) && link(i - 1) ? 1.3 : 1) * (1 + .01 * (S.reputation || 0)) * (S.legacy === 'franchise' ? 1.06 : 1);
    let price = (S.city.listed ? .85 : 1) * supply(i) * (1 + parcelPair(i)) * (hasAsset(4) ? 1.2 : 1) * (1 - wageRate(b)) * d.price * (1 + .15 * S.built) * (1 + .12 * b.marketing) * 1.85 ** b.level * (1 + .25 * S.prestige) * (S.legacy === 'family' ? 1.05 : 1) * (S.legacy === 'sale' ? 1.02 : 1) * [
        .73,
        1,
        1.48
    ][mode] * (b.manager && b.spec === 2 ? 1.2 : 1) * boost(2) * (i === 4 && link(3) ? 1.25 : 1) * (link(6) ? 1.2 : 1) * (S.boostUntil > t ? 3 : 1);
    let flow = min(...rates, demand), slow = [
        ...rates,
        demand
    ].indexOf(flow);
    return {
        rates,
        price,
        demand,
        flow,
        slow,
        profit: flow * price
    };
}
const idle = (t = now())=>extras() + sum(S.biz.map((b, i)=>b.owned ? calc(i, t).profit : 0));
const goals = [
    [
        'First sale',
        'Sell a cup of coffee.',
        ()=>biz(0).sold >= 1,
        20
    ],
    [
        'Helping hand',
        'Hire your first worker.',
        ()=>team() >= 1,
        35
    ],
    [
        'Hands free',
        'Staff all three jobs.',
        ()=>S.biz.some(full),
        100
    ],
    [
        'New horizons',
        'Open a second business.',
        ()=>owned() >= 2,
        300
    ],
    [
        'Middle management',
        'Hire a manager.',
        ()=>managers() > 0,
        500
    ],
    [
        'Moving up',
        'Evolve any business.',
        ()=>S.biz.some((b)=>b.level),
        1200
    ],
    [
        'Local employer',
        'Hire 15 staff.',
        ()=>team() >= 15,
        3500
    ],
    [
        'Diversify',
        'Own three businesses.',
        ()=>owned() >= 3,
        8000
    ],
    [
        'Expansion',
        'Operate five locations.',
        ()=>locations() >= 5,
        15000
    ],
    [
        'Developer',
        'Open Construction.',
        ()=>owned() >= 4,
        40000
    ],
    [
        'Millionaire',
        'Earn $1M this run.',
        ()=>S.earned >= 1e6,
        100000
    ],
    [
        'Hospitality',
        'Open a hotel.',
        ()=>owned() >= 5,
        300000
    ],
    [
        'Digital age',
        'Open a tech studio.',
        ()=>owned() >= 6,
        1e6
    ],
    [
        'Liftoff',
        'Own all seven firms.',
        ()=>owned() === 7,
        1e7
    ],
    [
        'Corporate giant',
        'Earn $1M/s at base rates.',
        ()=>idle(Infinity) >= 1e6,
        25e6
    ],
    [
        'Billionaire',
        'Earn $1B this run.',
        ()=>S.earned >= 1e9,
        1e8
    ]
];
function log(msg) {
    S.news.unshift(msg);
    S.news.length = min(5, S.news.length);
    dirty = true;
}
function toast(msg) {
    $('toast').textContent = msg;
    clearTimeout(toastid);
    toastid = setTimeout(()=>$('toast').textContent = '', 3000);
}
function check() {
    goals.forEach(([n, desc, f, r], j)=>{
        if (!S.claimed.includes(j) && f()) {
            S.claimed.push(j);
            S.cash += r;
            log(n + ' • Bonus ' + money(r));
            toast(n + '! +' + money(r));
        }
    });
}
function sell(i, n, value) {
    let b = biz(i), cash = n * value;
    b.sold += n;
    b.earned += cash;
    S.cash += cash;
    S.earned += cash;
    S.totalEarned += cash;
    civicSale(i, n);
    let o = S.order;
    const part = o && o.i === i ? o : o && o.partner && o.partner.i === i ? o.partner : null;
    if (part) {
        part.done = min(part.qty, part.done + n);
        if (o.done + 1e-6 >= o.qty && (!o.partner || o.partner.done + 1e-6 >= o.partner.qty)) {
            S.cash += o.reward;
            S.stars += o.stars;
            S.won++;
            if (o.contested) {
                S.reputation = min(12, (S.reputation || 0) + 1);
                S.momentumUntil = now() + 90000;
            }
            S.order = null;
            let m = (o.partner ? 'Street festival' : D[i].client) + ' delivered! +' + money(o.reward) + ' · +' + o.stars + ' ★' + (o.contested ? ' · street momentum' : '');
            log(m);
            toast(m);
        }
    }
}
function simulate(dt, t) {
    S.biz.forEach((b, i)=>{
        if (!b.owned) return;
        let { rates: r, demand, price } = calc(i, t), limit = cap(i), a = b.stock[0] + dt * r[0], made = min(a, dt * r[1]), sold = min(b.stock[1] + made, dt * r[2], dt * demand);
        made = min(made, limit - b.stock[1] + sold);
        b.stock[0] = min(limit, max(0, a - made));
        b.stock[1] = min(limit, max(0, b.stock[1] + made - sold));
        if (sold > 0) sell(i, sold, price);
    });
    districtTick(dt);
}
function advance(to) {
    let t = last;
    if (to <= t) return;
    let end = min(to, t + 28800000);
    const changes = [];
    for(let edge = t + (120 - S.city.market % 120) * 1000; edge < end; edge += 120000)changes.push(edge);
    let cuts = [
        ...changes,
        end,
        S.boostUntil,
        ...S.biz.map((b)=>b.pulse),
        ...S.biz.map((b)=>b.learnUntil),
        S.order?.end
    ].filter((n)=>n > t && n <= end).sort((a, b)=>a - b);
    for (let n of cuts){
        if (n > t) simulate((n - t) / 1000, t);
        t = n;
        if (S.order?.end && n >= S.order.end) {
            S.order = null;
            log('Rush order expired. You kept the regular sales.');
        }
    }
    last = to;
    check();
}
function spend(n) {
    if (n > S.cash + 1e-7) return false;
    S.cash = max(0, S.cash - n);
    return true;
}
function work(j) {
    advance(now());
    let i = S.selected, b = cur(), n = batch(i, j), p = calc(i).price;
    if (!b.owned) return;
    if (j < 2) n = min(n, floor(cap(i) - b.stock[j] + 1e-7));
    if (j > 0) n = min(n, floor(b.stock[j - 1] + 1e-7));
    if (n < 1) return;
    if (j > 0) b.stock[j - 1] = max(0, b.stock[j - 1] - n);
    if (j < 2) b.stock[j] += n;
    else sell(i, n, p);
    let f = document.createElement('div');
    f.className = 'cashpop';
    f.textContent = j === 2 ? '+' + money(n * p) : '+' + n + ' ' + D[i].items[j];
    $('scene').append(f);
    setTimeout(()=>f.remove(), 1050);
    check();
    paint();
}
function transact(type, j = 0) {
    advance(now());
    let i = S.selected, b = cur(), d = D[i], msg = '';
    if (type === 'open') {
        if (b.owned || !biz(i - 1)?.owned || !spend(shopOpenCost(i))) return;
        b.owned = true;
        tab = 0;
        msg = d.name + ' opened!';
    } else if (!b.owned) return;
    else if (type === 'hire') {
        if (!spend(hcost(i, j))) return;
        b.staff[j]++;
        syncTeam(i);
        msg = b.people[j].at(-1).name + ' joined ' + d.name;
    } else if (type === 'gear') {
        if (!spend(gcost(i, j))) return;
        b.gear[j]++;
        msg = d.tools[j] + ' upgraded';
    } else if (type === 'market') {
        if (!spend(mcost(i))) return;
        b.marketing++;
        msg = 'New campaign for ' + d.name;
    } else if (type === 'evolve') {
        if (!full(b) || b.level >= 3 || !spend(ecost(i))) return;
        b.level++;
        msg = 'Now operating as ' + d.levels[b.level];
    } else if (type === 'location') {
        if (!b.manager || !spend(lcost(i))) return;
        b.locations++;
        msg = d.name + ' • Location ' + b.locations + ' opened';
    } else if (type === 'boss') {
        if (!full(b) || b.manager || !spend(bossCost(i))) return;
        b.manager = true;
        b.spec = j;
        msg = specs[j][0] + ' now manages ' + d.name;
    } else if (type === 'switch') {
        if (!b.manager || b.ready > now()) return;
        b.spec = j;
        msg = specs[j][0] + ' assigned to ' + d.name;
    } else if (type === 'pulse') {
        if (!b.manager || b.ready > now()) return;
        b.ready = now() + 120000;
        b.pulse = now() + 30000;
        msg = specs[b.spec][0] + ' • 30s special activated';
    } else if (type === 'auto') {
        if (!b.manager) return;
        b.auto = !b.auto;
        msg = 'Reinvestment ' + (b.auto ? 'enabled' : 'disabled') + ' at ' + d.name;
    } else if (type === 'boost') {
        if (now() < S.boostReady) return;
        S.boostUntil = now() + 30000;
        S.boostReady = now() + 150000;
        msg = 'Flash sale • All businesses earn 3× for 30s';
    } else if (type === 'mode') {
        b.mode = j;
        msg = d.name + ' • ' + [
            'Value',
            'Standard',
            'Premium'
        ][j] + ' pricing';
    }
    if (msg) log(msg);
    check();
    refresh();
}
function reinvest() {
    S.biz.forEach((b, i)=>{
        if (!b.owned || !b.auto || !b.manager) return;
        let j = calc(i, Infinity).slow, cost = j === 3 ? mcost(i) : hcost(i, j), gear = j < 3 && gcost(i, j) / .55 < cost * b.staff[j];
        if (gear) cost = gcost(i, j);
        if (cost <= max(0, S.cash - S.reserve) * .08 && spend(cost)) {
            if (j === 3) b.marketing++;
            else if (gear) b.gear[j]++;
            else {
                b.staff[j]++;
                syncTeam(i);
            }
            log(D[i].name + ' • Manager bought ' + (j === 3 ? 'marketing' : gear ? D[i].tools[j] : D[i].roles[j]) + ' for ' + money(cost));
            if (i === S.selected) renderBody();
        }
    });
}

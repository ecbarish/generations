let modalScrollY = 0;
function lockModalScroll() {
    if (typeof window === 'undefined' || !document.body) return;
    if (document.body.classList && document.body.classList.contains('modal-open')) return;
    modalScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    document.body.classList.add('modal-open');
    document.body.style.top = '-' + modalScrollY + 'px';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    if (document.documentElement) document.documentElement.style.overflow = 'hidden';
}
function unlockModalScroll() {
    if (typeof window === 'undefined' || !document.body) return;
    document.body.classList.remove('modal-open');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    if (document.documentElement) document.documentElement.style.overflow = '';
    window.scrollTo(0, modalScrollY);
}
function modal(title, body, id = '') {
    $('dlg').classList.remove('city');
    panelName = id;
    $('dlg').innerHTML = '<h2>' + title + '</h2>' + body + '<button onclick="closeDlg()">Return to city</button>';
    if (!$('dlg').open) {
        lockModalScroll();
        $('dlg').showModal();
    }
}
function closeDlg() {
    panelName = '';
    $('dlg').close();
}
$('dlg').onclose = ()=>{
    panelName = '';
    unlockModalScroll();
};
function offer(i, rush) {
    let b = biz(i), d = D[i], pace = max(calc(i, Infinity).flow, d.speed * .65), qty = ceil(max(6, pace * (rush ? 84 : 42)) * (1 + min(1, S.won * .025))), reward = ceil(qty * d.price * 1.85 ** b.level * (rush ? 1.4 : .6));
    return {
        i,
        qty,
        reward,
        stars: rush ? 3 : 1,
        done: 0,
        end: rush ? now() + 75000 : 0
    };
}
let offers = [];
function board() {
    let o = S.order, i = cur().owned ? S.selected : 0;
    if (o && o.partner) {
        modal('Street festival', '<p>Complete both deliveries for ' + money(o.reward) + ' + ' + o.stars + ' ★. A rival bid cannot replace this accepted order.</p><p>' + D[o.i].name + ' · ' + num(o.done) + ' / ' + num(o.qty) + '</p><p>' + D[o.partner.i].name + ' · ' + num(o.partner.done) + ' / ' + num(o.partner.qty) + '</p><button onclick="cancelOrder()">Cancel festival order</button>', 'festival');
        paint();
        return;
    }
    if (o) {
        modal(D[o.i].client, '<p>' + D[o.i].name + ' · ' + money(o.reward) + ' + ' + o.stars + ' ★</p><p id=live></p><button class=primary onclick="closeDlg();selectShop(' + o.i + ')">Visit business</button><button onclick="cancelOrder()">Cancel order</button>', 'contract');
        paint();
        return;
    }
    offers = [
        offer(i, false),
        offer(i, true)
    ];
    modal('Contract desk', '<p><b>' + D[i].client + '</b> · ' + D[i].name + '</p><p>Sales after acceptance count toward this order. Keep all normal profits. Complete it to earn the bonus. Select a different business to see its offers.</p>' + streetStandingLine() + offers.map((v, j)=>bidCard(v, j, !!j)).join('') + '<p>Rush timers continue while away. No penalty for missing a deadline.</p>', 'contract');
}
function accept(j) {
    if (offers[j] && offers[j].partner) {
        advance(now());
        if (S.order) return;
        const o = offers[j];
        S.order = {
            ...o,
            partner: {
                ...o.partner
            },
            done: 0,
            end: 0
        };
        log('Street festival · ' + D[o.i].name + ' + ' + D[o.partner.i].name);
        closeDlg();
        paint();
        save();
        return;
    }
    placeBid(j, 'hold');
}
function cancelOrder() {
    if (S.order && confirm('Cancel the active contract? Your regular earnings stay.')) {
        S.order = null;
        log('Contract cancelled.');
        closeDlg();
        paint();
        save();
    }
}
function hq() {
    let n = floor(Math.sqrt(S.earned / 1e7));
    modal('Headquarters', '<p>City projects · ' + S.built + '/4 completed (+' + S.built * 15 + '% base profit). Work on a city project alongside a contract. The same sales count toward both.</p>' + '<p><b>' + S.stars + ' ★ available</b> · ' + S.won + ' contracts completed. Research applies to all businesses and survives an empire sale.</p>' + research.map(([name, desc], j)=>row('★', name + ' · ' + S.tech[j] + '/5', desc, S.tech[j] === 5 ? '<small>Max</small>' : '<button style="width:auto" onclick="study(' + j + ')" ' + (S.stars < S.tech[j] + 1 ? 'disabled' : '') + '>' + (1 + S.tech[j]) + ' ★</button>')).join('') + '<button onclick="milestones()">Milestones · ' + S.claimed.length + '/16</button><div class=sep></div><h3>Sell the empire</h3><p>Investor points · ' + S.prestige + ' (+' + 25 * S.prestige + '% profit)<br>Reach $10M in sales this run. Each exit keeps a different comeback perk.<br>Street reputation · ' + (S.reputation || 0) + ' · ' + streetStanding().name + (S.legacy ? ' · Last exit: ' + S.legacy : '') + '</p><p>' + streetStanding().detail + '</p><button class=dark onclick="sellAll()" ' + (!n ? 'disabled' : '') + '>Strategic Sale · ' + n + ' investor points · +2% sale value next run</button><button class=dark onclick="exitEmpire(\'franchise\')" ' + (!n ? 'disabled' : '') + '>Franchise IPO · fewer points · +6% demand next run</button><button class=dark onclick="exitEmpire(\'family\')" ' + (!n ? 'disabled' : '') + '>Family Holding · $400 start · +5% sale value</button>');
}
function study(j) {
    advance(now());
    if (S.tech[j] >= 5 || S.stars < S.tech[j] + 1) return;
    S.stars -= S.tech[j] + 1;
    S.tech[j]++;
    log(research[j][0] + ' research completed.');
    refresh();
    hq();
}
function milestones() {
    modal('Milestones', goals.map(([n, d, f, r], j)=>row(S.claimed.includes(j) ? '✓' : '·', n, d, '<b>' + money(r) + '</b>')).join(''));
}
function sellAll() {
    exitEmpire('sale');
}
function reserve() {
    modal('Cash reserve', '<p>Managers never spend below this amount. Your manual purchases can still use it.</p><input id=reserveval type=number min=0 value="' + S.reserve + '"><button class=primary onclick="setReserve()">Set reserve</button>');
}
function setReserve() {
    let v = Number($('reserveval').value);
    if (!Number.isFinite(v) || v < 0) return;
    S.reserve = v;
    closeDlg();
    refresh();
}
function menu() {
    modal('Main Street', '<p>Work the three steps from left to right or press 1, 2 and 3. Employees automate one step each. Each hire has an upfront cost. Wages are deducted from every sale. Set team pay and train staff in City Hall. Pricing and rival campaigns affect demand. Personal assets survive selling your empire. Automated output accumulates in fractions until enough is available for a manual action.</p><p>Use a flash sale for 30 seconds of triple profit. Compare prices against customer demand. Managers can reinvest every five seconds while the game is visible. Contracts and production run for up to eight hours offline, including while you manage another company.</p><p>To bring over your original empire, export its save from the old game and import that JSON here. This edition keeps your assets but recalculates income under the new rules.</p><button class=primary onclick="backup()">Export save</button><button onclick="$(\'file\').click()">Import save</button><input hidden type=file id=file accept=".json" onchange="restore(this)"><button onclick="resetGame()">Reset game</button>');
}
function resetGame() {
    if (confirm('Erase all progress, including investor points and research? Export a backup first to keep your empire.')) {
        saveHeld = false;
        S = initial();
        last = now();
        tab = 0;
        closeDlg();
        log('Daily Grind is open.');
        refresh();
    }
}

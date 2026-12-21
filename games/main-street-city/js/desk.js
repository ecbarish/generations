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
// One order slot. Both suppliers work at once, including during offline catch-up.
function festivalOffer(i,j){
    const a=offer(i,false), b=offer(j,false);
    return {...a, partner:{i:j,qty:b.qty,done:0}, stars:2, reward:a.reward+b.reward};
}
function festivalLine(part){
    const left=max(0,part.qty-part.done), flow=calc(part.i).flow;
    const pace=left<1e-6?'Delivered':flow>0?'About '+sec(ceil(left/flow))+' at current pace':'Needs manual sales or staff';
    return D[part.i].name+' · '+num(Math.floor(part.done+1e-6))+' / '+num(part.qty)+' · '+pace;
}
function festivalMenu(i){
    if(owned()<2)return '<p>Open a second business to supply the street festival together.</p>';
    return '<div class=note><b>🎪 Street festival · No deadline</b><p>Pair '+D[i].name+' with another shop. Keep your profits and earn two stars plus both standing bonuses when both deliveries arrive.</p>'+
      D.map((d,j)=>j===i||!biz(j).owned?'':'<button onclick="previewFestival('+i+','+j+')">'+d.icon+' Partner with '+d.name+'</button>').join('')+'</div>';
}
function previewFestival(i,j){
    if(S.order||i===j||!biz(i)?.owned||!biz(j)?.owned)return;
    const o=festivalOffer(i,j);
    offers=[o];
    modal('🎪 Street festival','<p>Both shops can deliver at the same time. Only new sales count. You can work the counters yourself or let staff finish while you’re away.</p>'+
        [o,o.partner].map(p=>'<p class=note>'+festivalLine(p)+'</p>').join('')+
        '<button class=primary onclick="accept(0)">Supply festival · '+money(o.reward)+' + 2 ★</button><button onclick="board()">Back to offers</button>');
}
function festivalDetails(o){
    modal('🎪 Street festival','<p>Complete both deliveries for '+money(o.reward)+' + 2 ★. No deadline.</p>'+
      [o,o.partner].map(p=>'<div class=note><p id="delivery'+p.i+'"></p><button onclick="viewShop('+p.i+')">Visit '+D[p.i].name+'</button></div>').join('')+
      '<button onclick="cancelOrder()">Cancel festival order</button>','festival');
    paint();
}
let offers = [];
function board() {
    let o = S.order, i = cur().owned ? S.selected : 0;
    if(o?.partner)return festivalDetails(o);
    if (o) {
        modal(D[o.i].client, '<p>' + D[o.i].name + ' · ' + money(o.reward) + ' + ' + o.stars + ' ★</p><p id=live></p><button class=primary onclick="closeDlg();selectShop(' + o.i + ')">Visit business</button><button onclick="cancelOrder()">Cancel order</button>', 'contract');
        paint();
        return;
    }
    offers = [
        offer(i, false),
        offer(i, true)
    ];
    modal('Contract desk', '<p><b>' + D[i].client + '</b> · ' + D[i].name + '</p><p>Sales after acceptance count toward this order. Keep all normal profits. Complete it to earn the bonus. Select a different business to see its offers.</p>' + festivalMenu(i) + offers.map((v, j)=>'<div class=note style="margin-top:10px"><b>' + (j ? 'Rush delivery · 75 seconds' : 'Standing order · No deadline') + '</b><p>Sell ' + num(v.qty) + ' units · ' + (j ? 'Need ' + (v.qty / 75).toFixed(2) + '/s' : 'No time pressure') + '<br>Current idle pace ' + calc(i).flow.toFixed(2) + '/s.</p><button class="primary" onclick="accept(' + j + ')">Accept · ' + money(v.reward) + ' + ' + v.stars + ' ★</button></div>').join('') + '<p>Rush timers continue while away. No penalty for missing a deadline.</p>');
}
function accept(j) {
    advance(now());
    if (S.order) return;
    let o = offers[j];
    S.order = {
        ...o,
        end: j ? now() + 75000 : 0
    };
    log(o.partner ? 'Street festival · '+D[o.i].name+' + '+D[o.partner.i].name : 'Accepted ' + D[o.i].client + ' · ' + o.qty + ' units');
    closeDlg();
    paint();
    save();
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
    modal('Headquarters', '<p>City projects · ' + S.built + '/4 completed (+' + S.built * 15 + '% base profit). Work on a city project alongside a contract. The same sales count toward both.</p>' + '<p><b>' + S.stars + ' ★ available</b> · ' + S.won + ' contracts completed. Research applies to all businesses and survives an empire sale.</p>' + research.map(([name, desc], j)=>row('★', name + ' · ' + S.tech[j] + '/5', desc, S.tech[j] === 5 ? '<small>Max</small>' : '<button style="width:auto" onclick="study(' + j + ')" ' + (S.stars < S.tech[j] + 1 ? 'disabled' : '') + '>' + (1 + S.tech[j]) + ' ★</button>')).join('') + '<button onclick="milestones()">Milestones · ' + S.claimed.length + '/16</button><div class=sep></div><h3>Sell the empire</h3><p>Investor points · ' + S.prestige + ' (+' + 25 * S.prestige + '% profit)<br>Reach $10M in sales this run. Each new point adds 25% to all future sale values.</p><button class=dark onclick="sellAll()" ' + (!n ? 'disabled' : '') + '>Sell for ' + n + ' investor points</button>');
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
    advance(now());
    let gain = floor(Math.sqrt(S.earned / 1e7));
    if (!gain || !confirm('Sell all firms and start again? Cash, contracts, staff, upgrades and milestones reset. Keep your personal wallet, purchases, completed projects, research, stars and investor points. Company land and shares reset.')) return;
    S = {
        ...initial(),
        tech: S.tech,
        stars: S.stars,
        won: S.won,
        prestige: S.prestige + gain,
        totalEarned: S.totalEarned,
        cycle: S.cycle + 1,
        built: S.built,
        city: {
            ...founder(),
            wallet: S.city.wallet,
            assets: S.city.assets
        }
    };
    tab = 0;
    last = now();
    log('Empire sold • +' + gain + ' investor points.');
    closeDlg();
    refresh();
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

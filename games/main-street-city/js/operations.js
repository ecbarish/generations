function selectShop(i) {
    S.selected = i;
    tab = 0;
    refresh();
}
function change(t) {
    tab = t;
    renderBody();
    paint();
}
function bindTabs() {
    const nav = $('tabs');
    if (!nav || nav.dataset.bound === '1') return;
    nav.dataset.bound = '1';
    nav.addEventListener('click', (e)=>{
        const btn = e.target.closest ? e.target.closest('button') : e.target;
        if (!btn || !nav.contains(btn)) return;
        const buttons = [...nav.querySelectorAll('button')];
        const i = buttons.indexOf(btn);
        if (i >= 0) change(i);
    });
}
function refresh() {
    let i = S.selected, b = cur();
    street(i);
    $('title').textContent = D[i].levels[b.level];
    $('shops').innerHTML = D.map((q, k)=>`<button class="shop ${i === k ? 'sel' : ''} ${biz(k).owned ? '' : 'lock'}" onclick="selectShop(${k})"><span class=tile style="--tint:${q.tint}">${q.icon}</span><span><b>${q.name}</b><small id="biz${k}"></small></span></button>`).join('');
    $('market').innerHTML = b.owned ? `<div class=label>Local market</div><h3 style="margin-top:6px">Pricing strategy</h3><div class=price>${[
        'Value',
        'Standard',
        'Premium'
    ].map((n, j)=>`<button class="${b.mode === j ? 'active' : ''}" onclick="transact('mode',${j})">${n}</button>`).join('')}</div><div id=forecast></div><div class=sep></div><div id=demand></div><button id=ad class=full onclick="transact('market')"></button><small style="margin-top:7px">+55% demand and +12% of base price.</small>` : '<h3>Acquisitions</h3><p style="margin-top:8px">Profits from all your businesses share one balance. Your other teams keep working while you build this one.</p>';
    $('links').innerHTML = `<div class=label>Business link</div><h3 style="margin:6px 0">${link(i) ? 'Partnership active' : 'Unlock at tier 2'}</h3><p>${benefits[i]}</p><button class="full smallbtn" onclick="hq()">Research &amp; milestones →</button>`;
    renderBody();
    dirty = true;
    paint();
    save();
}
function row(icon, n, desc, button = '') {
    return '<div class=entry><span class=tile>' + icon + '</span><div><h4>' + n + '</h4><small>' + desc + '</small></div>' + button + '</div>';
}
function buy(type, j, cost, label = '') {
    return '<button data-cost="' + cost + '" onclick="transact(\'' + type + '\',' + j + ')">' + (label || money(cost)) + '</button>';
}
function renderBody() {
    let i = S.selected, b = cur(), d = D[i], out = '';
    const tabHost = $('tabs');
    if (!b.owned) tabHost.innerHTML = '';
    else if (tabHost.dataset.ready !== '1' || tabHost.querySelectorAll('button').length !== 4) {
        tabHost.innerHTML = [
            'Operations',
            'Upgrades',
            'Managers',
            'Expansion'
        ].map((n, j)=>`<button type="button" data-tab="${j}" class="${tab === j ? 'active' : ''}">${n}</button>`).join('');
        tabHost.dataset.ready = '1';
        bindTabs();
    } else {
        [...tabHost.querySelectorAll('button')].forEach((btn, j)=>btn.className = tab === j ? 'active' : '');
    }
    if (!b.owned) {
        out = `<div class=label>Purchase price</div><h2>${money(shopOpenCost(i))}</h2><div class=meter><i id=acq></i></div><p id=needed></p>` + row(d.icon, d.client, 'Contract unlocked with this business.') + row('👥', 'First team · ' + money(sum(d.hire)), 'One employee per job before research discounts. Income is an estimate.') + row('↗', 'Starting profit · ' + money(calc(i, Infinity).price * d.speed * (hasAsset(1) ? 1.1 : 1) * .93 * ([
            1,
            3,
            6
        ].includes(i) && link(i - 1) ? 1.25 : 1) * (1 + .15 * S.tech[0])) + '/s', 'With one worker per task at standard pricing.') + '<button class="full primary" id=openShop onclick="transact(\'open\')">Open ' + d.name + '</button>';
    } else if (tab === 0) {
        out = `<div class=split><div><h3>Production line</h3><small>Work or hire · Sale prices include wages</small></div><div><button id=flash class="warm smallbtn" onclick="transact('boost')"></button><small id=flashwhy></small></div></div><div class=tasks>${range.map((j)=>`<div class=task id=t${j}><div class=split><span class=tile>${d.icons[j]}</span><span class=label id=tag${j}></span></div><h4>${d.items[j]}</h4><strong id=q${j}></strong><div class=meter><i id=m${j}></i></div><small id=r${j}></small><button class=primary id=w${j} onclick="work(${j})">${d.jobs[j]}${batch(i, j) > 1 ? ' ×' + batch(i, j) : ''}</button><small>${d.roles[j]} · ${b.staff[j]} hired</small><button id=h${j} onclick="transact('hire',${j})">Hire ${money(hcost(i, j))}</button></div>`).join('')}</div><div class=note id=hint></div><div class="split wrap" style="margin-top:12px"><small>1 / 2 / 3 to work each step</small><button class=smallbtn onclick="board()">View contracts →</button></div>`;
    } else if (tab === 1) {
        out = '<h3>Equipment &amp; marketing</h3><p>Each equipment level boosts staff capacity by 55% and improves manual output.</p>' + range.map((j)=>row(d.icons[j], d.tools[j] + ' · Lv ' + b.gear[j], d.jobs[j] + ' · Click output ' + batch(i, j) + ' → ' + (ceil(1.7 ** (b.gear[j] + 1) * (1 + b.level)) + S.tech[3] + Number(hasAsset(0))), buy('gear', j, gcost(i, j)))).join('') + row('📣', 'Marketing · Lv ' + b.marketing, '+55% demand and +12% of base price.', buy('market', 0, mcost(i))) + row('★', 'City research', 'Use contract stars for permanent upgrades across the portfolio.', '<button onclick="hq()">Visit HQ</button>');
    } else if (tab === 2) {
        out = '<h3>' + (b.manager ? 'Manager on duty · ' + specs[b.spec][0] : 'Choose a manager') + '</h3><p>' + (b.manager ? 'Reassign for free when the special ability is ready.' : 'Staff all three tasks first. Every manager adds 25% staff speed plus a specialty.') + '</p>';
        if (b.manager) out += '<button id=pulse class="full primary" onclick="transact(\'pulse\')"></button>' + row('↻', 'Reinvestment', 'Every 5s, spend up to 8% of cash above your shared reserve to upgrade the current bottleneck. Active while open.', buy('auto', 0, 0, b.auto ? 'On ✓' : 'Off')) + '<button class="full smallbtn" onclick="reserve()">Set shared reserve · ' + money(S.reserve) + '</button>';
        out += specs.map(([n, role, desc], j)=>row([
                '⚙',
                '📣',
                '📊'
            ][j], n + ' · ' + role, desc, b.manager ? b.spec === j ? '<span class=pill>On duty</span>' : '<button class=swap onclick="transact(\'switch\',' + j + ')">Assign</button>' : full(b) ? buy('boss', j, bossCost(i)) : '<span class="pill orange">Need staff</span>')).join('');
    } else {
        out = '<h3>Grow your brand</h3><p>Each evolution adds 85% to sale value, more storage and larger manual batches.</p>' + d.levels.map((n, j)=>row(j <= b.level ? '✓' : j + 1, n, j === 1 ? benefits[i] : (1.85 ** j).toFixed(2) + '× starting sale price', j === b.level ? '<span class=pill>Current</span>' : j === b.level + 1 ? full(b) ? buy('evolve', 0, ecost(i)) : '<small>Staff all jobs</small>' : '')).join('') + row('🏘', 'Open a branch · ' + b.locations + ' now', 'Each branch duplicates your team capacity and local demand.', b.manager ? buy('location', 0, lcost(i)) : '<small>Hire a manager</small>') + '<div class=note style="margin-top:14px">Sales here · ' + money(b.earned) + ' earned from ' + num(b.sold) + ' units.</div>';
    }
    $('body').innerHTML = out;
}
function paint() {
    cityLive();
    let i = S.selected, d = D[i], b = cur(), t = now(), a = calc(i, t), base = idle(Infinity), tally = owned();
    $('cash').textContent = money(S.cash);
    $('life').textContent = money(S.earned) + ' sales this run';
    const empireIdle = idle(t);
    $('income').textContent = money(empireIdle) + '/s';
    $('hour').textContent = money(base * 3600) + '/hr before boosts';
    $('team').textContent = num(team());
    $('mgrs').textContent = managers() + ' managers';
    $('count').textContent = tally + ' / 7';
    $('loc').textContent = locations() + ' locations · ' + S.won + ' contracts';
    $('rank').textContent = [
        '',
        'Starter',
        'Local',
        'Growing',
        'Regional',
        'National',
        'Global',
        'Orbital'
    ][tally];
    $('stars').textContent = S.stars + ' ★';
    $('details').textContent = b.owned ? 'Tier ' + (b.level + 1) + ' · ' + money(a.price) + ' per sale' : 'New investment';
    $('rate').textContent = b.owned ? money(a.profit) + '/s' : money(shopOpenCost(i));
    $('autotext').textContent = b.owned ? 'This shop idle · empire ' + money(empireIdle) + '/s' : 'To open';
    D.forEach((q, k)=>{
        $('biz' + k).textContent = biz(k).owned ? full(biz(k)) ? money(calc(k).profit) + '/s · ' + biz(k).locations + ' sites' : 'Owner operated' : k === tally ? S.cash >= shopOpenCost(k) ? 'Ready to open' : money(shopOpenCost(k)) + ' to open' : 'Locked · ' + money(shopOpenCost(k));
    });
    if (b.owned) {
        $('forecast').innerHTML = range.map((j)=>{
            let f = calc(i, t, j);
            return '<div class=split style="padding:3px 0"><small>' + [
                'Value',
                'Standard',
                'Premium'
            ][j] + ' · ' + money(f.price) + '</small><b class="' + (b.mode === j ? 'good' : '') + '">' + money(f.profit) + '/s</b></div>';
        }).join('') + '<small style="margin-top:7px">This shop idle at each price. Empire idle is ' + money(empireIdle) + '/s, matching the top bar. Hands-on sales bypass demand limits.</small>';
        $('demand').innerHTML = '<div class=split><b>Demand</b><b>' + +a.demand.toFixed(2) + '/s</b></div><div class=meter><i style="width:' + 100 * a.flow / a.demand + '%"></i></div><small>' + Math.round(100 * a.flow / a.demand) + '% served by staff · ' + pressureText() + '. Rival campaigns change this shop\'s demand, so idle profit can dip when the street mood changes. Opening another shop does not cut this shop\'s rate.</small>';
        $('ad').textContent = 'Advertise · ' + money(mcost(i));
        $('ad').disabled = S.cash < mcost(i);
        if (tab === 0) {
            range.forEach((j)=>{
                let slow = j === a.slow && full(b);
                $('t' + j).className = 'task' + (slow ? ' slow' : '');
                $('tag' + j).textContent = slow ? 'Limit' : b.staff[j] ? 'Auto' : 'Manual';
                $('q' + j).textContent = num(j < 2 ? b.stock[j] : b.sold);
                $('m' + j).style.width = (j < 2 ? 100 * b.stock[j] / cap(i) : 100 * a.flow / a.demand) + '%';
                $('r' + j).textContent = b.staff[j] ? +a.rates[j].toFixed(2) + '/s capacity' : j < 2 ? 'Storage ' + cap(i) : 'Manual sales';
                $('w' + j).disabled = j > 0 && b.stock[j - 1] < .9999999 || j < 2 && b.stock[j] > cap(i) - .9999999;
                $('h' + j).disabled = S.cash < hcost(i, j);
            });
            $('flash').disabled = S.boostReady > t;
            $('flash').textContent = S.boostUntil > t ? '3× · ' + ceil((S.boostUntil - t) / 1000) + 's' : S.boostReady > t ? 'Ready ' + sec(ceil((S.boostReady - t) / 1000)) : '⚡ 3× Flash sale';
            $('flash').title = S.boostUntil > t ? 'Flash sale is running. All shops earn triple until the timer ends.' : S.boostReady > t ? 'Flash sale is cooling down. Wait until the timer reaches zero, then you can start another 30 seconds of triple profit.' : 'Start a 30 second flash sale. Every open shop earns triple profit.';
            if ($('flashwhy')) $('flashwhy').textContent = S.boostUntil > t ? 'Triple profit is active across every open shop.' : S.boostReady > t ? 'Cooling down · ready in ' + sec(ceil((S.boostReady - t) / 1000)) + '. Each flash sale needs a 2 minute wait after the 30 second rush.' : 'Ready now · 30s of triple profit, then a 2 minute wait.';
            let j = a.slow;
            $('hint').innerHTML = !sum(b.staff) ? '<b>Start here.</b> ' + d.jobs.join(' → ') + '. Each sale earns ' + money(a.price) + '.' + (!S.claimed.includes(0) ? ' Your first sale adds a $20 bonus.' : '') : !full(b) ? '<b>Next hire · ' + d.roles[j] + '.</b> Staff every step to earn while away. City Hall → People adjusts pay and training. Keep working the remaining jobs by hand.' : j === 3 ? '<b>Demand limits sales.</b> Try a lower price or run an ad before hiring more staff.' : '<b>' + d.jobs[j] + ' limits output.</b> ' + (a.rates.filter((r)=>Math.abs(r - a.flow) < 1e-6).length > 1 ? 'Several jobs are tied. Improve each tied task for higher output.' : 'Hire a ' + d.roles[j].toLowerCase() + ' or upgrade ' + d.tools[j].toLowerCase() + '.') + ' Compare pricing to maximize profit.';
        }
        if (tab === 2 && b.manager) {
            $('pulse').disabled = b.ready > t;
            $('pulse').textContent = b.pulse > t ? 'Active · ' + ceil((b.pulse - t) / 1000) + 's' : b.ready > t ? 'Ready in ' + sec(ceil((b.ready - t) / 1000)) : 'Activate ' + specs[b.spec][0] + ' · 30s';
            document.querySelectorAll('.swap').forEach((el)=>el.disabled = b.ready > t);
        }
        document.querySelectorAll('[data-cost]').forEach((el)=>el.disabled = S.cash < Number(el.dataset.cost));
    } else {
        $('acq').style.width = min(100, 100 * S.cash / shopOpenCost(i)) + '%';
        $('needed').textContent = i > tally ? 'Open ' + D[i - 1].name + ' first.' : S.cash < shopOpenCost(i) ? money(shopOpenCost(i) - S.cash) + ' more needed.' : 'You can afford this business.';
        $('openShop').disabled = i > tally || S.cash < shopOpenCost(i);
    }
    projectCard();
    let o = S.order, card = o ? '<div class=label>Active · ' + D[o.i].name + '</div><h3>' + D[o.i].client + '</h3><p id=orderline></p><div class=meter><i id=orderbar></i></div><b class=coin>' + money(o.reward) + ' + ' + o.stars + ' ★</b><button class="full warm" onclick="board()">Manage order</button>' : '<div class=label>Contract desk</div><h3>Earn research stars</h3><p>Fill a client order for extra cash and permanent upgrades.</p><button class="full warm" onclick="board()">Choose a contract →</button>';
    if(o?.partner)card='<div class=label>Joint contract</div><h3>🎪 Street festival</h3><p id=orderline></p><div class=meter><i id=orderbar></i></div><p id=partnerline></p><div class=meter><i id=partnerbar></i></div><b class=coin>'+money(o.reward)+' + 2 ★</b><button class="full warm" onclick="board()">Manage festival</button>';
    if(panelName==='festival' && !o?.partner){
        modal('Festival complete','<p>Both deliveries arrived. Your cash and two stars have been credited.</p><button onclick="board()">Choose another contract</button>');
    }
    if ($('contract').dataset.key !== card) {
        $('contract').innerHTML = card;
        $('contract').dataset.key = card;
    }
    if (o) {
        if(o.partner){
            for(const p of [o,o.partner]){
                const id=p===o?'order':'partner', line=festivalLine(p);
                $(id+'line').textContent=line;
                $(id+'bar').style.width=100*p.done/p.qty+'%';
                if(panelName==='festival')$('delivery'+p.i).textContent=line;
            }
        } else $('orderline').textContent = num(o.done) + ' / ' + num(o.qty) + ' · ' + (o.end ? sec(max(0, ceil((o.end - t) / 1000))) + ' left' : 'No deadline');
        $('orderbar').style.width = 100 * o.done / o.qty + '%';
    }
    if (dirty) {
        let next = goals.find((g, k)=>!S.claimed.includes(k)), g = next ? '<div class=label>Next milestone</div><h3>' + next[0] + '</h3><p>' + next[1] + '</p><b>+' + money(next[3]) + ' bonus</b>' : '<h3>All milestones complete</h3>';
        if (tally < 7) g += '<div class=sep></div><small>Next · ' + D[tally].name + ' · ' + money(shopOpenCost(tally)) + '</small><div class=meter><i class=nextbar></i></div>';
        $('goal').innerHTML = g;
        $('mobilegoal').innerHTML = g;
        $('news').replaceChildren();
        S.news.forEach((msg)=>{
            let el = document.createElement('div');
            el.className = 'feed';
            el.textContent = msg;
            $('news').append(el);
        });
        dirty = false;
    }
    if (tally < 7) document.querySelectorAll('.nextbar').forEach((el)=>el.style.width = min(100, 100 * S.cash / shopOpenCost(tally)) + '%');
    if (panelName === 'contract' && $('live')) $('live').textContent = o ? $('orderline').textContent : 'Order closed. Reopen the contract desk for a new order.';
}

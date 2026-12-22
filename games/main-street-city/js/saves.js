function save() {
    try {
        if (saveHeld) return;
        S.time = last;
        if (window.Arcade) {
            if (!window.Arcade.save(key, S)) throw Error();
            window.Arcade.report('main-street-city', {
                summary: owned() + ' businesses',
                detail: money(S.cash) + ' cash'
            });
        } else localStorage.setItem(key, JSON.stringify(S));
        $('saveState').textContent = '✓ Saved locally';
    } catch  {
        $('saveState').textContent = 'Use ☰ to export';
    }
}
function backup() {
    advance(now());
    save();
    let a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([
        JSON.stringify(S)
    ], {
        type: 'application/json'
    }));
    a.download = 'Main-Street-Empire.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href), 1500);
}
function read(data) {
    let x = JSON.parse(data), valid = (v, limit = 1e70)=>Number.isFinite(v) && v >= 0 && v <= limit, integer = (v, limit = 1e12)=>Number.isSafeInteger(v) && valid(v, limit), arr = (v, n, test)=>Array.isArray(v) && v.length === n && v.every((z)=>test(z));
    if (!x || !arr(x.biz, 7, (b)=>!!b) || !integer(x.selected, 6) || !valid(x.time) || !valid(x.earned) || !valid(x.cash)) throw Error();
    let s = {
        ...initial(),
        ...x
    };
    if (![
        s.stars,
        s.won,
        s.prestige,
        s.cycle
    ].every((v)=>integer(v)) || ![
        s.boostReady,
        s.boostUntil,
        s.reserve,
        s.totalEarned
    ].every((v)=>valid(v)) || !arr(s.tech, 4, (v)=>integer(v, 5)) || !Array.isArray(s.claimed) || !s.claimed.every((v)=>integer(v, 15))) throw Error();
    if (s.reputation == null) s.reputation = 0;
    if (s.momentumUntil == null) s.momentumUntil = 0;
    if (s.eventReady == null) s.eventReady = 0;
    if (s.legacy == null) s.legacy = '';
    if (s.event === undefined) s.event = null;
    if (s.eventHist == null || typeof s.eventHist !== 'object') s.eventHist = { worker: '', type: '' };
    if (s.eventHist.worker == null) s.eventHist.worker = '';
    if (s.eventHist.type == null) s.eventHist.type = '';
    if (s.eventTurn == null) s.eventTurn = 0;
    if (s.hireSerial == null) s.hireSerial = 0;
    if (!Array.isArray(s.departed)) s.departed = [];
    if (!Array.isArray(s.parcelSpec) || s.parcelSpec.length !== 4) s.parcelSpec = [0, 0, 0, 0];
    if (!integer(s.reputation, 12) || !valid(s.momentumUntil) || !valid(s.eventReady) || typeof s.legacy !== 'string' || ![
        '',
        'sale',
        'franchise',
        'family'
    ].includes(s.legacy) || !arr(s.parcelSpec, 4, (v)=>integer(v, 1))) throw Error();
    if (typeof s.eventHist.worker !== 'string' || typeof s.eventHist.type !== 'string' || !integer(s.eventTurn, 1e9) || !integer(s.hireSerial, 1e9) || s.departed.length > 80 || !s.departed.every((u)=>typeof u === 'string')) throw Error();
    if (s.event && (typeof s.event !== 'object' || typeof s.event.id !== 'string' || !integer(s.event.i, 6) || !integer(s.event.j, 2) || !integer(s.event.k, 500) || (s.event.uid != null && typeof s.event.uid !== 'string'))) throw Error();
    s.biz = x.biz.map((old, i)=>{
        let b = {
            ...fresh(i),
            ...old
        };
        if (typeof b.owned !== 'boolean' || typeof b.auto !== 'boolean' || typeof b.manager !== 'boolean' || !arr(b.staff, 3, (v)=>integer(v, 500)) || !arr(b.gear, 3, (v)=>integer(v, 250)) || !arr(b.stock, 2, (v)=>valid(v)) || !integer(b.level, 3) || !integer(b.spec, 2) || !integer(b.mode, 2) || !integer(b.marketing, 250) || !integer(b.locations, 250) || !b.locations || ![
            b.earned,
            b.sold,
            b.pulse,
            b.ready
        ].every((v)=>valid(v)) || i === 0 && !b.owned || i && b.owned && !x.biz[i - 1].owned) throw Error();
        if (b.learnUntil == null) b.learnUntil = 0;
        if (!valid(b.learnUntil)) throw Error();
        return b;
    });
    if (!integer(s.built, 4) || s.project && (!civic[s.built] || !arr(s.project, civic[s.built][2].length, (v)=>valid(v)))) throw Error();
    validateEmpire(s, integer, valid, arr);
    s.departed = s.departed.filter((u)=>typeof u === 'string').slice(0, 80);
    if (s.event) {
        const crew = s.biz[s.event.i] && s.biz[s.event.i].people[s.event.j];
        const worker = crew && crew[s.event.k];
        const uid = worker && worker.uid;
        if (!worker || (s.event.uid && uid && s.event.uid !== uid) || (uid && s.departed.includes(uid)) || (s.event.uid && s.departed.includes(s.event.uid))) s.event = null;
        else if (uid) s.event.uid = uid;
    }
    let o = s.order;
    if (o && (!integer(o.i, 6) || !s.biz[o.i].owned || ![
        o.qty,
        o.reward,
        o.end,
        o.done
    ].every((v)=>valid(v)) || !integer(o.stars, 3))) throw Error();
    if (o && 'partner' in o) {
        const p=o.partner;
        if (!p || !integer(p.i,6) || !s.biz[p.i].owned || p.i===o.i ||
            !valid(p.qty) || !p.qty || !valid(p.done,p.qty) || !o.qty ||
            o.done>o.qty || o.end!==0 || o.stars!==2) throw Error();
    }
    s.news = Array.isArray(s.news) ? s.news.filter((n)=>typeof n === 'string').slice(0, 5) : [];
    return s;
}
async function restore(el) {
    try {
        pending = read(await el.files[0].text());
        modal('Load this empire?', '<p>Replace your current game with ' + pending.biz.filter((b)=>b.owned).length + ' businesses and ' + money(pending.cash) + ' cash?</p><button class=primary onclick="loadPending()">Replace and load</button>');
    } catch  {
        modal('Save not recognized', '<p>Choose an exported Main Street JSON save.</p>');
    }
}
function loadPending() {
    if (!pending) return;
    S = pending;
    saveHeld = false;
    pending = null;
    last = now();
    tab = 0;
    closeDlg();
    log('Save imported.');
    refresh();
}

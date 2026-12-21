const VERSION = '0.3.1';
let saveHeld = false;
try {
    let raw = window.Arcade ? JSON.stringify(window.Arcade.load(key) || null) : localStorage.getItem(key);
    if (!raw || raw === 'null') raw = localStorage.getItem('mainstreet-city-2') || localStorage.getItem('mainstreet-empire-v1');
    if (raw) {
        S = read(raw);
        let start = S.cash;
        last = min(S.time, now());
        advance(now());
        if (S.cash - start > .01) away = 'While away • +' + money(S.cash - start);
        log(away || 'Welcome back to Main Street.');
    } else log('Daily Grind is open! Grind your first batch of beans.');
} catch  {
    saveHeld = true;
    S = initial();
    $('saveState').textContent = 'Session only';
    log('Save unavailable. Export from ☰ before leaving. Import a valid backup or reset to resume saving.');
}
let autoTime = now(), saved = now();
refresh();
if (away) toast(away);
function tick() {
    if (document.hidden) return;
    let t = now();
    advance(t);
    if (t - autoTime >= 5000) {
        reinvest();
        autoTime = t;
    }
    paint();
    depthTick();
    if (t - saved >= 4000) {
        save();
        saved = t;
    }
}
setInterval(tick, 250);
document.addEventListener('visibilitychange', ()=>{
    if (document.hidden) {
        advance(now());
        save();
    } else {
        let start = S.cash;
        tick();
        if (S.cash - start > 1) toast('While away • +' + money(S.cash - start));
    }
});
window.addEventListener('pagehide', ()=>{
    if (!document.hidden) {
        advance(now());
        save();
    }
});
document.addEventListener('keydown', (e)=>{
    if (!$('dlg').open && tab === 0 && cur().owned && !e.ctrlKey && !e.altKey && !e.metaKey && [
        '1',
        '2',
        '3'
    ].includes(e.key)) {
        e.preventDefault();
        work(+e.key - 1);
    }
});

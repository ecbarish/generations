const STREET_INK = '#1e1a22';
const STREET_LAMP = '#f2d080';
const STREET_CREAM = '#fff7e3';
const STREET_PAPER = '#fff2d9';
const STREET_WHITE = '#ffffff';
const STREET_GLASS = '#315866';
const STREET_SKY = '#97d3ea';
const STREET_SKYLINE = '#8ab5c5';
const STREET_LEAF = '#39765d';
const STREET_GRASS = '#9fc58e';
const STREET_PAVE = '#e3d5b6';
const STREET_ROAD = '#637780';
const STREET_TIMBER = '#7d5334';
const STREET_BRICK = '#a8503c';
const STREET_STEEL = '#6f7d8c';
const STREET_SLATE = '#46525f';
const STREET_SKIN = '#ebad82';
const STREET_HAIR = '#3d302c';
const STREET_OUT = 'stroke="' + STREET_INK + '" stroke-width="2.5" stroke-linejoin="round"';

function streetBox(x, y, w, h, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + STREET_OUT + (extra || '') + '/>';
}
function streetPoly(points, fill) {
    return '<polygon points="' + points + '" fill="' + fill + '" ' + STREET_OUT + '/>';
}
function streetWin(x, y, w, h, lit) {
    return '<rect class="lampwin" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1" fill="' + (lit ? STREET_LAMP : STREET_GLASS) + '" ' + STREET_OUT + '/>';
}
function streetLampCount(k, slots) {
    if (k <= 0) return 0;
    if (k === 1) return Math.min(1, slots);
    if (k === 2) return Math.min(Math.max(3, Math.ceil(slots / 2)), slots);
    return slots;
}
function streetWindows(list, k) {
    const lit = streetLampCount(k, list.length);
    return list.map((w, n) => streetWin(w[0], w[1], w[2], w[3], n < lit)).join('');
}
function streetHighlight(x, y, w) {
    return '<path d="M' + (x + 6) + ' ' + (y + 6) + 'h' + (w - 12) + 'M' + (x + 6) + ' ' + (y + 6) + 'v18" fill="none" stroke="' + STREET_CREAM + '" stroke-width="3"/>';
}
function streetSide(x, y, h) {
    return '<path d="M' + x + ' ' + y + 'l10 8v' + (h - 8) + 'l-10-8z" fill="' + STREET_SLATE + '" ' + STREET_OUT + '/>';
}
function streetDoor(c) {
    return streetBox(499, 139, 98, 97, c) + streetBox(508, 149, 80, 87, STREET_GLASS) + '<path d="M548 150v87" stroke="' + STREET_CREAM + '" stroke-width="4"/>' + '<circle cx="560" cy="199" r="4" fill="' + STREET_LAMP + '"/>';
}
function streetGroundWall(x, y, w, fill) {
    return streetBox(x, y, w, 236 - y, fill) + streetHighlight(x, y, w) + streetSide(x + w, y, 236 - y);
}
function streetPlinth(x, w) {
    return '<path d="M' + x + ' 234h' + w + '" stroke="' + STREET_TIMBER + '" stroke-width="6"/>';
}
function streetAwning(x, y, w, c) {
    let s = '<path d="M' + x + ' ' + (y + 28) + 'h' + w + '" stroke="' + STREET_SLATE + '" stroke-width="4"/>';
    const n = 10, step = w / n;
    for (let j = 0; j < n; j++) s += '<path d="M' + (x + j * step) + ' ' + y + 'h' + step + 'l4 22v4q-8 10-16 0v-4z" fill="' + (j % 2 ? c : STREET_CREAM) + '" ' + STREET_OUT + '/>';
    return s;
}
function streetManagerFlag(b, y) {
    if (!b.manager) return '';
    return '<g class="streetflag"><path d="M448 ' + y + 'v22" stroke="' + STREET_INK + '" stroke-width="2.5"/><path d="M448 ' + y + 'h18l-5 5 5 5h-18z" fill="' + STREET_BRICK + '" ' + STREET_OUT + '/></g>';
}
function streetStaffFigure(j) {
    const shirts = [STREET_BRICK, '#b5722e', '#217e91'];
    return '<g transform="translate(' + (301 + j * 65) + ' 172)"><g class="bob" style="animation-delay:-' + j * .34 + 's"><rect x="-15" y="10" width="30" height="29" rx="10" fill="' + shirts[j] + '"/><circle r="13" fill="' + STREET_SKIN + '"/><path d="M-14 0q-1-17 13-16q16-1 15 15l-8-6-11 3z" fill="' + STREET_HAIR + '"/><path d="M-14-7q9-17 23-5l9 5z" fill="' + STREET_LAMP + '"/><circle cx="-4" r="1.5" fill="' + STREET_INK + '"/><circle cx="5" r="1.5" fill="' + STREET_INK + '"/><path d="M-3 6q4 3 7-1" fill="none" stroke="' + STREET_INK + '" stroke-width="1.6"/></g></g>';
}

function streetCoffee(k, c, l) {
    if (k === 0) {
        return {
            top: 70,
            landmark: '<rect x="478" y="158" width="10" height="8" fill="' + STREET_LAMP + '"/>',
            art: '<path d="M258 102h8v116h-8zm311 0h8v116h-8" fill="' + STREET_TIMBER + '" ' + STREET_OUT + '/>' + streetBox(247, 192, 343, 42, c, ' rx="5"') + '<rect x="254" y="201" width="330" height="23" rx="4" fill="' + STREET_PAPER + '"/>' + '<circle cx="286" cy="233" r="16" fill="' + STREET_SLATE + '"/><circle cx="552" cy="233" r="16" fill="' + STREET_SLATE + '"/><circle cx="286" cy="233" r="8" fill="' + STREET_WHITE + '"/><circle cx="552" cy="233" r="8" fill="' + STREET_WHITE + '"/>' + streetBox(475, 154, 56, 37, STREET_STEEL, ' rx="6"') + '<rect x="479" y="159" width="48" height="17" rx="3" fill="' + STREET_SLATE + '"/><circle cx="490" cy="166" r="5" fill="' + STREET_LAMP + '"/><path d="M501 178h16l-3 11h-10z" fill="' + STREET_WHITE + '"/><path d="M553 171h18l-3 18h-12z" fill="' + STREET_CREAM + '"/>',
            front: ''
        };
    }
    const spec = [
        null,
        { left: 226, right: 616, eave: 112, peak: 56, chim: [470, 62, 22, 30], wins: [[250, 150, 70, 50]], extraL: '' },
        { left: 216, right: 626, eave: 84, peak: 30, chim: [478, 40, 22, 40], wins: [[262, 44, 28, 18], [330, 44, 28, 18], [530, 44, 28, 18], [250, 150, 70, 50]], extraL: '<circle cx="612" cy="124" r="14" fill="' + l + '" ' + STREET_OUT + '/><path d="M598 124h-16" stroke="' + STREET_TIMBER + '" stroke-width="4"/>' },
        { left: 206, right: 636, eave: 66, peak: 10, chim: [486, 22, 22, 44], wins: [[250, 26, 24, 16], [300, 26, 24, 16], [520, 26, 24, 16], [250, 48, 24, 14], [300, 48, 24, 14], [520, 48, 24, 14], [250, 150, 70, 50]], extraL: streetBox(408, 4, 26, 18, STREET_CREAM) + '<circle cx="492" cy="150" r="6" fill="' + STREET_LAMP + '"/><circle cx="604" cy="150" r="6" fill="' + STREET_LAMP + '"/>' + streetBox(678, 196, 82, 40, STREET_PAPER) + '<path d="M688 196q31-28 62 0" fill="' + c + '" ' + STREET_OUT + '/>' }
    ][k];
    const w = spec.right - spec.left;
    const roof = streetPoly((spec.left - 12) + ',' + spec.eave + ' 421,' + spec.peak + ' ' + (spec.right + 12) + ',' + spec.eave, c);
    const chim = streetBox(spec.chim[0], spec.chim[1], spec.chim[2], spec.chim[3], STREET_BRICK) + '<rect x="' + (spec.chim[0] - 2) + '" y="' + spec.chim[1] + '" width="' + (spec.chim[2] + 4) + '" height="6" fill="' + STREET_CREAM + '" ' + STREET_OUT + '/>';
    return {
        top: Math.min(spec.peak, spec.chim[1], k === 3 ? 4 : 99),
        landmark: roof + chim + spec.extraL,
        art: streetGroundWall(spec.left, spec.eave, w, l) + streetWindows(spec.wins, k) + streetDoor(c) + streetPlinth(spec.left, w) + (k >= 1 ? streetAwning(spec.left + 8, spec.eave, w - 16, c) : ''),
        front: ''
    };
}

function streetPizza(k, c, l) {
    const spec = [
        { left: 236, right: 606, eave: 112, crest: 62, dome: [520, 66, 46, 34], chim: 52, wins: [[250, 150, 70, 50]] },
        { left: 226, right: 616, eave: 108, crest: 50, dome: [528, 58, 52, 38], chim: 42, wins: [[250, 150, 70, 50]] },
        { left: 216, right: 626, eave: 84, crest: 36, dome: [636, 70, 64, 50], chim: 32, wins: [[250, 46, 36, 22], [300, 46, 36, 22], [250, 150, 70, 50]] },
        { left: 206, right: 636, eave: 70, crest: 28, dome: [500, 52, 70, 48], chim: 26, wins: [[240, 40, 28, 16], [286, 40, 28, 16], [520, 40, 28, 16], [240, 56, 28, 14], [286, 56, 28, 14], [250, 150, 70, 50]] }
    ][k];
    const w = spec.right - spec.left;
    const arch = '<path d="M' + (spec.left - 12) + ' ' + spec.eave + ' Q421 ' + spec.crest + ' ' + (spec.right + 12) + ' ' + spec.eave + ' Z" fill="' + STREET_BRICK + '" ' + STREET_OUT + '/>';
    let scallop = '';
    for (let x = spec.left; x < spec.right; x += 22) scallop += '<path d="M' + x + ' ' + spec.eave + ' q11 12 22 0" fill="none" stroke="' + STREET_CREAM + '" stroke-width="3"/>';
    const dome = '<ellipse cx="' + (spec.dome[0] + spec.dome[2] / 2) + '" cy="' + (spec.dome[1] + spec.dome[3] / 2) + '" rx="' + (spec.dome[2] / 2) + '" ry="' + (spec.dome[3] / 2) + '" fill="' + STREET_BRICK + '" ' + STREET_OUT + '/>' + streetBox(spec.dome[0] + spec.dome[2] / 2 - 6, spec.chim, 12, spec.dome[1] - spec.chim + 8, STREET_BRICK);
    let extra = '';
    if (k >= 1) extra += '<circle cx="' + (spec.dome[0] + 10) + '" cy="' + (spec.chim + 2) + '" r="7" fill="' + STREET_CREAM + '"/><circle cx="' + (spec.dome[0] + 22) + '" cy="' + (spec.chim - 4) + '" r="6" fill="' + STREET_CREAM + '"/>';
    if (k >= 1) extra += '<path d="M' + spec.left + ' ' + spec.eave + ' h' + w + ' v16 q-12 10-24 0 q-12 10-24 0 q-12 10-24 0 q-12 10-24 0 q-12 10-24 0 q-12 10-24 0 q-12 10-24 0 q-12 10-24 0 q-12 10-24 0" fill="' + c + '" ' + STREET_OUT + '/>';
    if (k >= 2) extra += streetBox(216, 120, 12, 116, STREET_TIMBER) + streetBox(288, 120, 12, 116, STREET_TIMBER) + '<path d="M216 120h84" stroke="' + STREET_TIMBER + '" stroke-width="6"/>' + '<circle cx="236" cy="132" r="10" fill="' + STREET_LEAF + '"/><circle cx="268" cy="128" r="12" fill="' + STREET_LEAF + '"/>';
    if (k >= 3) extra += streetPoly('560,34 600,10 604,38', c) + '<path d="M582 38v18" stroke="' + STREET_INK + '" stroke-width="2.5"/>' + streetBox(640, 168, 60, 68, STREET_STEEL) + '<circle cx="704" cy="222" r="12" fill="' + STREET_SLATE + '"/><circle cx="732" cy="222" r="12" fill="' + STREET_SLATE + '"/><path d="M698 210h40l-6-16h-22z" fill="' + STREET_BRICK + '" ' + STREET_OUT + '/>';
    return {
        top: Math.min(spec.crest, spec.chim, k >= 3 ? 4 : 99),
        landmark: arch + dome + extra,
        art: streetGroundWall(spec.left, spec.eave, w, l) + scallop + streetWindows(spec.wins, k) + streetDoor(c) + streetPlinth(spec.left, w),
        front: ''
    };
}

function streetGarage(k, c, l) {
    const spec = [
        { left: 236, right: 606, eave: 96, peak: 64, para: 96 },
        { left: 226, right: 616, eave: 92, peak: 52, para: 92 },
        { left: 216, right: 626, eave: 96, peak: 26, para: 36 },
        { left: 206, right: 636, eave: 96, peak: 14, para: 14 }
    ][k];
    const w = spec.right - spec.left;
    let teeth = '';
    const x0 = spec.left - 14, x1 = spec.right + 14, span = (x1 - x0) / 3;
    for (let t = 0; t < 3; t++) {
        const x = x0 + t * span;
        teeth += streetPoly(x + ',' + spec.eave + ' ' + x + ',' + spec.peak + ' ' + (x + span * 0.42) + ',' + spec.peak + ' ' + (x + span) + ',' + spec.eave, t === 1 ? STREET_GLASS : c);
    }
    let extra = teeth;
    if (k >= 2) extra += streetBox(spec.left, spec.para, w, spec.eave - spec.para, STREET_GLASS) + streetWin(spec.left + 24, spec.para + 10, 70, 28, k >= 2) + streetWin(spec.left + 120, spec.para + 10, 70, 28, k >= 3);
    if (k >= 1) extra += '<circle cx="695" cy="214" r="12" fill="' + STREET_SLATE + '" ' + STREET_OUT + '/><circle cx="695" cy="200" r="12" fill="' + STREET_SLATE + '" ' + STREET_OUT + '/><circle cx="695" cy="186" r="12" fill="' + STREET_SLATE + '" ' + STREET_OUT + '/>';
    if (k >= 2) extra += streetBox(690, 60, 22, 176, STREET_STEEL) + '<circle cx="701" cy="78" r="12" fill="' + c + '" ' + STREET_OUT + '/>';
    if (k >= 3) extra += streetBox(636, 150, 134, 12, c) + streetBox(648, 162, 8, 74, STREET_STEEL) + streetBox(748, 162, 8, 74, STREET_STEEL) + '<rect x="694" y="48" width="14" height="12" fill="' + STREET_LAMP + '"/>';
    const roller = streetBox(238, 140, 244, 96, STREET_STEEL);
    let slats = '';
    for (let y = 150; y < 230; y += 10) slats += '<path d="M242 ' + y + 'h236" stroke="' + STREET_SLATE + '" stroke-width="2"/>';
    const lift = k >= 1 ? '<path d="M300 188h80l16 18h-112z" fill="none" stroke="' + STREET_SLATE + '" stroke-width="3"/>' : '';
    const wins = k >= 3 ? [[250, 150, 40, 24]] : [];
    return {
        top: spec.peak,
        landmark: extra,
        art: streetGroundWall(spec.left, spec.eave, w, l) + roller + slats + lift + streetWindows(wins, k) + streetDoor(c) + streetPlinth(spec.left, w),
        front: ''
    };
}

function streetBuild(k, c, l) {
    const spec = [
        { left: 236, right: 606, eave: 112, peak: 66, mast: 42, jib: 38 },
        { left: 226, right: 616, eave: 108, peak: 52, mast: 30, jib: 26 },
        { left: 216, right: 626, eave: 84, peak: 32, mast: 18, jib: 16 },
        { left: 206, right: 636, eave: 70, peak: 14, mast: 8, jib: 6 }
    ][k];
    const w = spec.right - spec.left;
    const frame = streetPoly((spec.left - 14) + ',' + spec.eave + ' 421,' + spec.peak + ' ' + (spec.right + 14) + ',' + spec.eave, k === 0 ? STREET_PAPER : c);
    let rafters = '';
    for (let x = spec.left; x < spec.right; x += 28) rafters += '<path d="M421 ' + spec.peak + ' L' + x + ' ' + spec.eave + '" stroke="' + STREET_INK + '" stroke-width="2"/>';
    const crane = '<path d="M681 ' + spec.mast + 'h9v' + (227 - spec.mast) + 'h-9z" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/><path d="M550 ' + spec.jib + 'h210v9H550z" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/><path d="M590 ' + (spec.jib + 9) + 'v30" stroke="' + STREET_STEEL + '" stroke-width="4"/>';
    let extra = frame + rafters + crane;
    if (k === 1) extra += '<path d="M' + spec.left + ' ' + spec.eave + ' L421 ' + spec.peak + ' L421 ' + spec.eave + ' Z" fill="' + c + '" ' + STREET_OUT + '/>' + streetBox(560, 120, 8, 116, STREET_STEEL) + streetBox(612, 120, 8, 116, STREET_STEEL) + '<path d="M560 140h60M560 170h60M560 200h60" stroke="' + STREET_STEEL + '" stroke-width="3"/>';
    if (k >= 2) extra += streetWindows([[250, 46, 32, 18], [300, 46, 32, 18], [520, 46, 32, 18]], k);
    if (k >= 3) extra += '<path d="M120 227V70h9v157" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/><path d="M120 74h90v8h-90z" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/><circle cx="548" cy="128" r="7" fill="' + STREET_LAMP + '"/><circle cx="628" cy="128" r="7" fill="' + STREET_LAMP + '"/>';
    const skin = k === 0 ? STREET_PAPER : l;
    return {
        top: Math.min(spec.peak, spec.mast, spec.jib),
        landmark: extra,
        art: streetGroundWall(spec.left, spec.eave, w, skin) + (k === 0 ? '<path d="M260 130h80M260 160h80M260 190h80M500 130h70M500 160h70" stroke="' + STREET_TIMBER + '" stroke-width="3"/>' : '') + streetWindows([[250, 150, 70, 50]], k) + streetDoor(c) + streetPlinth(spec.left, w),
        front: ''
    };
}

function streetHotel(k, c, l) {
    const spec = [
        { left: 236, right: 606, eave: 112, top: 48, dormers: [[300, 62], [516, 62]] },
        { left: 226, right: 616, eave: 108, top: 36, dormers: [[280, 50], [400, 48], [520, 50]] },
        { left: 216, right: 626, eave: 96, top: 22, dormers: [[270, 36], [400, 34], [530, 36]] },
        { left: 206, right: 636, eave: 78, top: 14, dormers: [[250, 28], [330, 26], [490, 26], [560, 28]] }
    ][k];
    const w = spec.right - spec.left;
    const mansard = streetPoly((spec.left - 14) + ',' + spec.eave + ' ' + (spec.left + 10) + ',' + spec.top + ' ' + (spec.right - 10) + ',' + spec.top + ' ' + (spec.right + 14) + ',' + spec.eave, c);
    let dorm = '';
    spec.dormers.forEach((d, n) => { dorm += streetBox(d[0], d[1], 26, 22, STREET_PAPER) + streetWin(d[0] + 5, d[1] + 4, 16, 12, k >= 2 || (k === 1 && n === 0) || k >= 3); });
    let extra = mansard + dorm + streetBox(492, 128, 112, 10, c);
    if (k >= 1) extra += streetBox(488, 138, 14, 98, STREET_CREAM) + streetBox(590, 138, 14, 98, STREET_CREAM) + streetBox(668, 188, 62, 48, STREET_STEEL) + '<circle cx="682" cy="236" r="8" fill="' + STREET_SLATE + '"/><circle cx="716" cy="236" r="8" fill="' + STREET_SLATE + '"/><path d="M676 188h46l-8-16h-30z" fill="' + c + '" ' + STREET_OUT + '/>';
    if (k >= 2) extra += streetBox(150, 120, 72, 116, l) + streetPoly('146,120 186,96 226,120', c) + '<path d="M' + spec.left + ' 96h' + w + '" stroke="' + STREET_CREAM + '" stroke-width="4"/>' + streetWindows([[250, 48, 28, 18], [300, 48, 28, 18], [520, 48, 28, 18]], k);
    if (k >= 3) extra += streetBox(130, 128, 86, 108, l) + streetBox(636, 128, 124, 108, l) + '<path d="M421 14v-10" stroke="' + STREET_INK + '" stroke-width="2.5"/><path d="M421 4h16l-4 4 4 4h-16z" fill="' + c + '"/>' + '<circle cx="492" cy="150" r="6" fill="' + STREET_LAMP + '"/><circle cx="604" cy="150" r="6" fill="' + STREET_LAMP + '"/>';
    return {
        top: k >= 3 ? 4 : spec.top,
        landmark: extra,
        art: streetGroundWall(spec.left, spec.eave, w, l) + streetWindows([[250, 150, 70, 50]], k) + streetDoor(c) + streetPlinth(spec.left, w),
        front: ''
    };
}

function streetTech(k, c, l) {
    const spec = [
        { left: 236, right: 606, roof: 78, ant: 44 },
        { left: 226, right: 616, roof: 52, ant: 32 },
        { left: 216, right: 626, roof: 34, ant: 21 },
        { left: 206, right: 636, roof: 60, ant: 11 }
    ][k];
    const w = spec.right - spec.left;
    let extra = streetBox(spec.left - 4, spec.roof, w + 8, 12, c) + '<path d="M560 ' + spec.ant + 'V' + spec.roof + '" stroke="' + STREET_INK + '" stroke-width="2.5"/><ellipse cx="560" cy="' + spec.ant + '" rx="' + (k >= 2 ? 14 : 10) + '" ry="7" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/>';
    if (k >= 1) extra += '<rect x="' + (spec.left + 8) + '" y="' + (spec.roof - 10) + '" width="' + (w - 16) + '" height="10" fill="' + STREET_LEAF + '"/><rect x="600" y="' + (spec.ant + 8) + '" width="28" height="18" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/>';
    let curtain = '';
    const panes = [];
    for (let y = 120; y <= 196; y += 26) for (let x = 246; x <= 450; x += 40) panes.push([x, y, 32, 20]);
    const lit = streetLampCount(k, panes.length);
    panes.forEach((p, n) => { curtain += streetWin(p[0], p[1], p[2], p[3], n < lit || k >= 3); });
    let art = streetGroundWall(spec.left, spec.roof + 12, w, STREET_GLASS) + curtain + streetDoor(c) + streetPlinth(spec.left, w);
    if (k === 2) {
        extra += streetBox(216, 34, 254, 12, c) + streetBox(520, 34, 106, 12, c) + streetBox(470, 70, 50, 16, STREET_STEEL);
        art = streetGroundWall(216, 46, 254, STREET_GLASS) + streetGroundWall(520, 46, 106, l) + curtain + streetDoor(c) + streetPlinth(216, 410);
    }
    if (k >= 3) {
        extra += streetBox(330, 12, 190, 48, c) + streetBox(206, 60, 124, 12, STREET_STEEL) + streetBox(520, 60, 116, 12, STREET_STEEL) + '<ellipse cx="425" cy="12" rx="16" ry="5" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/><rect x="338" y="28" width="174" height="10" fill="' + STREET_LAMP + '"/>';
        art = streetGroundWall(206, 72, 124, l) + streetGroundWall(330, 60, 190, STREET_GLASS) + streetGroundWall(520, 72, 116, l) + curtain + streetDoor(c) + streetPlinth(206, 430);
    }
    return { top: spec.ant, landmark: extra, art: art, front: '' };
}

function streetSpace(k, c, l) {
    const spec = [
        { left: 236, right: 606, eave: 112, crest: 60, rock: 86 },
        { left: 226, right: 616, eave: 108, crest: 48, rock: 70 },
        { left: 216, right: 626, eave: 96, crest: 38, rock: 54 },
        { left: 206, right: 636, eave: 84, crest: 4, rock: 48 }
    ][k];
    const w = spec.right - spec.left;
    const arch = '<path d="M' + (spec.left - 14) + ' ' + spec.eave + ' Q421 ' + spec.crest + ' ' + (spec.right + 14) + ' ' + spec.eave + ' Z" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/>';
    let ribs = '';
    for (let x = spec.left; x < spec.right; x += 36) ribs += '<path d="M421 ' + spec.crest + ' L' + x + ' ' + spec.eave + '" stroke="' + STREET_SLATE + '" stroke-width="2"/>';
    const rocket = '<path d="M708 211l14-38q-7-' + (211 - spec.rock - 38) + ' 16-' + (211 - spec.rock) + ' 25 40 16 ' + (211 - spec.rock) + 'l15 38z" fill="' + STREET_WHITE + '" ' + STREET_OUT + '/><circle cx="738" cy="' + (spec.rock + 28) + '" r="11" fill="#3f6a9b"/>';
    let extra = arch + ribs + rocket;
    if (k >= 1) extra += streetBox(690, 40, 14, 187, STREET_STEEL) + '<path d="M690 60h14M690 90h14M690 120h14M690 150h14M690 180h14" stroke="' + STREET_SLATE + '" stroke-width="2"/>';
    if (k >= 2) extra += '<path d="M250 112a30 30 0 0 1 60 0" fill="' + STREET_CREAM + '" ' + STREET_OUT + '/><path d="M280 82v30" stroke="' + STREET_INK + '" stroke-width="2.5"/>';
    if (k >= 3) extra += '<path d="M648 236V70" stroke="' + STREET_STEEL + '" stroke-width="8"/><ellipse cx="648" cy="68" rx="28" ry="16" fill="' + STREET_STEEL + '" ' + STREET_OUT + '/><path d="M730 220l10-28q-4-52 14-70 18 24 12 70l12 28z" fill="' + STREET_WHITE + '" ' + STREET_OUT + '/><circle cx="748" cy="168" r="7" fill="#3f6a9b"/>' + streetBox(206, 200, 40, 36, STREET_SLATE) + '<circle cx="250" cy="228" r="5" fill="' + STREET_LAMP + '"/><circle cx="286" cy="228" r="5" fill="' + STREET_LAMP + '"/><circle cx="560" cy="228" r="5" fill="' + STREET_LAMP + '"/>';
    const slitLit = k >= 1;
    return {
        top: spec.crest,
        landmark: extra,
        art: streetGroundWall(spec.left, spec.eave, w, l) + streetWin(300, 150, 120, 28, slitLit) + streetWindows([[250, 150, 40, 40]], k) + streetDoor(c) + streetPlinth(spec.left, w),
        front: ''
    };
}

function streetIndustry(i, k, c, l) {
    return [streetCoffee, streetPizza, streetGarage, streetBuild, streetHotel, streetTech, streetSpace][i](k, c, l);
}

function street(i) {
    let b = biz(i), d = D[i], c = d.color, l = d.tint, k = b.level, city = '', trees = '', staff = '';
    for (let j = 0; j < 16; j++) {
        let x = j * 57, h = 65 + j * 41 % 92;
        city += '<g transform="translate(' + x + ' ' + (213 - h) + ')"><rect width="54" height="' + h + '" fill="' + STREET_SKYLINE + '"/><rect width="54" height="' + h + '" fill="url(#windows)"/></g>';
    }
    for (let x of [42, 166, 672, 808]) trees += '<g transform="translate(' + x + ' 0)"><ellipse cy="229" rx="41" ry="7" fill="#46525f40"/><path d="M0 229V130" stroke="' + STREET_TIMBER + '" stroke-width="10"/><circle cy="142" r="39" fill="' + STREET_LEAF + '"/><circle cx="-18" cy="148" r="29" fill="' + STREET_LEAF + '"/><circle cx="12" cy="119" r="31" fill="' + STREET_LEAF + '"/><circle cx="24" cy="149" r="26" fill="' + STREET_LEAF + '"/><circle cx="-4" cy="111" r="17" fill="' + STREET_LEAF + '"/></g>';
    for (let j = 0; j < 3; j++) if (b.staff[j]) staff += streetStaffFigure(j);
    const civicFill = [STREET_BRICK, STREET_LEAF, STREET_STEEL, '#454e77'];
    for (let j = 0; j < S.built; j++) {
        let x = [109, 767, 178, 630][j];
        city += '<g transform="translate(' + x + ' 0)"><rect x="-20" y="79" width="40" height="126" fill="' + civicFill[j] + '"/><rect x="-18" y="83" width="35" height="110" fill="url(#windows)"/><path d="M-26 80L0 55L26 80Z" fill="' + STREET_SLATE + '"/><path d="M0 56V28" stroke="' + STREET_SLATE + '" stroke-width="3"/><path d="M0 28h26l-7 7 7 7H0Z" fill="' + STREET_BRICK + '"/></g>';
    }
    const built = streetIndustry(i, k, c, l);
    const cart = i === 0 && !k;
    const sign = '<rect x="234" y="70" width="368" height="40" rx="5" fill="' + c + '" ' + STREET_OUT + '/><rect class="signplate" x="246" y="73" width="344" height="34" rx="3" fill="' + l + '"/><text class="brand" x="418" y="97" text-anchor="middle" font-size="23" letter-spacing="4" font-family="Georgia" font-weight="900" fill="' + STREET_INK + '">' + d.brand + '</text>';
    const board = '<g transform="translate(625 187)"><path d="M0 52L8 0H42L50 52" fill="' + STREET_TIMBER + '" ' + STREET_OUT + '/><rect class="aboard" x="9" y="6" width="32" height="39" rx="2" fill="' + STREET_GLASS + '"/><text class="aboardtext" x="25" y="23" fill="' + STREET_LAMP + '" font-size="9" font-weight="bold" text-anchor="middle">' + (b.owned ? 'OPEN' : 'SOON') + '</text><path d="M15 30h20m-17 6h14" stroke="' + STREET_LAMP + '" stroke-width="2"/></g>';
    const icon = '<text x="' + (cart ? 416 : 546) + '" y="' + (cart ? 221 : 192) + '" font-size="' + (cart ? 23 : 22) + '" text-anchor="middle">' + d.icon + '</text>';
    const counter = '<rect x="236" y="189" width="' + (cart ? 361 : 249) + '" height="10" rx="4" fill="' + STREET_TIMBER + '"/>';
    const cartFront = cart ? '<rect x="247" y="192" width="343" height="42" rx="5" fill="' + c + '" ' + STREET_OUT + '/><rect x="254" y="201" width="330" height="23" rx="4" fill="' + STREET_PAPER + '"/><circle cx="286" cy="233" r="16" fill="' + STREET_SLATE + '"/><circle cx="552" cy="233" r="16" fill="' + STREET_SLATE + '"/><circle cx="286" cy="233" r="8" fill="' + STREET_WHITE + '"/><circle cx="552" cy="233" r="8" fill="' + STREET_WHITE + '"/>' : '';
    $('scene').innerHTML = '<svg viewBox="0 0 840 282" aria-label="' + d.name + ' storefront" role="img"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="' + STREET_SKY + '"/><stop offset="1" stop-color="' + STREET_PAPER + '"/></linearGradient><pattern id="windows" width="17" height="21" patternUnits="userSpaceOnUse"><rect width="8" height="11" x="6" y="6" fill="' + STREET_LAMP + '" opacity=".55"/></pattern><clipPath id="staffclip"><rect x="270" y="140" width="200" height="49"/></clipPath></defs>' +
        '<rect width="840" height="280" fill="url(#sky)"/><circle cx="118" cy="52" r="34" fill="' + STREET_LAMP + '"/><g class="cloud" fill="' + STREET_WHITE + '" opacity=".8"><rect x="206" y="53" width="128" height="17" rx="9"/><circle cx="245" cy="49" r="18"/><circle cx="273" cy="45" r="26"/><rect x="560" y="34" width="115" height="15" rx="8"/><circle cx="607" cy="31" r="17"/></g>' + city +
        '<rect y="198" width="840" height="46" fill="' + STREET_GRASS + '"/><rect y="221" width="840" height="31" fill="' + STREET_PAVE + '"/><rect y="248" width="840" height="34" fill="' + STREET_ROAD + '"/><path d="M0 270h840" stroke="' + STREET_LAMP + '" stroke-width="3" stroke-dasharray="30 26"/>' + trees +
        '<ellipse cx="430" cy="237" rx="220" ry="9" fill="#46525f40"/>' +
        '<g class="front" data-industry="' + i + '" data-tier="' + k + '"><g class="landmark">' + built.landmark + streetManagerFlag(b, Math.max(8, built.top + 4)) + '</g>' + built.art + '</g>' +
        '<g clip-path="url(#staffclip)">' + staff + '</g>' + cartFront + counter + sign + icon + board +
        '<g class="car"><rect y="239" width="88" height="24" rx="7" fill="' + STREET_BRICK + '"/><path d="M10 242l14-19h35l17 19z" fill="' + STREET_BRICK + '"/><path d="M20 239l8-12h11v12zm24-12h13l10 12H44z" fill="' + STREET_SLATE + '"/><circle cx="18" cy="263" r="9" fill="' + STREET_SLATE + '"/><circle cx="69" cy="263" r="9" fill="' + STREET_SLATE + '"/><rect x="80" y="244" width="8" height="7" rx="2" fill="' + STREET_LAMP + '"/></g></svg><div class=status>' + (b.owned ? '● ' + (full(b) ? 'Automated' : 'Owner operated') : 'New venture') + ' · ' + b.locations + ' site' + (b.locations > 1 ? 's' : '') + '</div>';
}

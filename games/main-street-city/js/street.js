function street(i) {
    let b = biz(i), d = D[i], c = d.color, l = d.tint, k = b.level, art = '', city = '', trees = '', staff = '', awning = '', extra = '';
    for(let j = 0; j < 16; j++){
        let x = j * 57, h = 65 + j * 41 % 92;
        city += '<g transform="translate(' + x + ' ' + (213 - h) + ')"><rect width="54" height="' + h + '" fill="' + [
            '#a5c4cd',
            '#b4cfd2',
            '#8ab5c5'
        ][j % 3] + '"/><rect width="54" height="' + h + '" fill="url(#windows)"/></g>';
    }
    for (let x of [
        42,
        166,
        672,
        808
    ])trees += '<g transform="translate(' + x + ' 0)"><ellipse cy="229" rx="41" ry="7" fill="#5a8b7955"/><path d="M0 229V130" stroke="#835d42" stroke-width="10"/><circle cy="142" r="39" fill="#39765d"/><circle cx="-18" cy="148" r="29" fill="#4d9566"/><circle cx="12" cy="119" r="31" fill="#71ab65"/><circle cx="24" cy="149" r="26" fill="#55935a"/><circle cx="-4" cy="111" r="17" fill="#91bf73"/></g>';
    for(let j = 0; j < 3; j++)if (b.staff[j]) staff += '<g transform="translate(' + (301 + j * 65) + ' 172)"><g class="bob" style="animation-delay:-' + j * .34 + 's"><rect x="-15" y="10" width="30" height="29" rx="10" fill="' + [
        '#c85437',
        '#f1ad44',
        '#36899c'
    ][j] + '"/><circle r="13" fill="' + [
        '#ebad82',
        '#b37754',
        '#efbf94'
    ][j] + '"/><path d="M-14 0q-1-17 13-16q16-1 15 15l-8-6-11 3z" fill="#3d302c"/><path d="M-14-7q9-17 23-5l9 5z" fill="#f5c568"/><circle cx="-4" r="1.5"/><circle cx="5" r="1.5"/><path d="M-3 6q4 3 7-1" fill="none" stroke="#70472b" stroke-width="1.6"/></g></g>';
    for(let j = 0; j < 16; j++)awning += '<path d="M' + (234 + j * 23) + ' 106h23l6 29v6q-11 14-23 0v-6z" fill="' + (j % 2 ? c : '#fff2d9') + '"/>';
    for(let j = 0; j < S.built; j++){
        let x = [
            109,
            767,
            178,
            630
        ][j];
        city += '<g transform="translate(' + x + ' 0)"><rect x="-20" y="79" width="40" height="126" fill="' + [
            '#bf735e',
            '#509679',
            '#718da3',
            '#7f85b4'
        ][j] + '"/><rect x="-18" y="83" width="35" height="110" fill="url(#windows)"/><path d="M-26 80L0 55L26 80Z" fill="#466273"/><path d="M0 56V28" stroke="#52636e" stroke-width="3"/><path d="M0 28h26l-7 7 7 7H0Z" fill="#f29a41"/></g>';
    }
    let cart = i === 0 && !k;
    if (cart) art = '<path d="M258 102h8v116h-8zm311 0h8v116h-8" fill="#7d5334"/><rect x="247" y="192" width="343" height="42" rx="5" fill="' + c + '"/><rect x="254" y="201" width="330" height="23" rx="4" fill="#fff1c9"/><path d="M266 213h115m73 0h105" stroke="' + c + '" stroke-width="2"/><circle cx="286" cy="233" r="16" fill="#293e42"/><circle cx="552" cy="233" r="16" fill="#293e42"/><circle cx="286" cy="233" r="8" fill="#cdd6c6"/><circle cx="552" cy="233" r="8" fill="#cdd6c6"/><rect x="475" y="154" width="56" height="37" rx="6" fill="#677a77"/><rect x="479" y="159" width="48" height="17" rx="3" fill="#304343"/><circle cx="490" cy="166" r="5" fill="#fce8b3"/><path d="M501 178h16l-3 11h-10z" fill="#fff"/><path d="M553 171h18l-3 18h-12z" fill="#faf0d6"/><path d="M552 171h21" stroke="#5d3f30" stroke-width="4"/>';
    else {
        art = '<rect x="220" y="65" width="401" height="173" fill="' + l + '"/><rect x="211" y="55" width="420" height="16" rx="4" fill="' + c + '"/><rect x="238" y="143" width="244" height="77" rx="3" fill="#315866"/><path d="M243 148h65l-59 62h-6zm85 0h24l-63 66h-23z" fill="#fff" opacity=".13"/><rect x="499" y="139" width="98" height="99" fill="' + c + '"/><path d="M508 149h80v87h-80z" fill="#385c6d"/><path d="M548 150v87" stroke="#f6edcd" stroke-width="4"/><circle cx="560" cy="199" r="4" fill="#f6d892"/><path d="M213 234h413" stroke="#946e56" stroke-width="8"/>';
        for(let j = 0; j < k; j++)extra += '<rect x="235" y="' + (39 - j * 15) + '" width="370" height="18" fill="' + c + '"/><rect x="243" y="' + (42 - j * 15) + '" width="354" height="11" fill="#98cbd5"/><path d="M250 ' + (47 - j * 15) + 'h345" stroke="' + c + '" stroke-width="12" stroke-dasharray="7 36"/>';
        if (i === 3) extra += '<path d="M690 227V26h-9v200M550 30h210v-9H550zM590 31v30" fill="none" stroke="#d98a2c" stroke-width="5"/>';
        if (i === 6) extra += '<path d="M708 211l14-38q-7-94 16-125 25 40 16 125l15 38z" fill="#f2f6ee"/><circle cx="738" cy="114" r="11" fill="#4f7699"/>';
    }
    $('scene').innerHTML = `<svg viewBox="0 0 840 282" aria-label="${d.name} storefront" role="img"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#97d3ea"/><stop offset="1" stop-color="#fff1ce"/></linearGradient><pattern id="windows" width="17" height="21" patternUnits="userSpaceOnUse"><rect width="8" height="11" x="6" y="6" fill="#ebf6ed" opacity=".55"/></pattern></defs>
<rect width="840" height="280" fill="url(#sky)"/><circle cx="692" cy="56" r="34" fill="#ffe7a0"/><g class="cloud" fill="#fff" opacity=".8"><rect x="106" y="53" width="128" height="17" rx="9"/><circle cx="145" cy="49" r="18"/><circle cx="173" cy="45" r="26"/><rect x="490" y="34" width="115" height="15" rx="8"/><circle cx="537" cy="31" r="17"/></g>${city}
<rect y="198" width="840" height="46" fill="#9fc58e"/><rect y="221" width="840" height="31" fill="#e3d5b6"/><rect y="248" width="840" height="34" fill="#637780"/><path d="M0 270h840" stroke="#efdfa6" stroke-width="3" stroke-dasharray="30 26"/>${trees}<ellipse cx="416" cy="237" rx="220" ry="9" fill="#555c462b"/>${extra}${art}${staff}<rect x="236" y="189" width="${cart ? 361 : 249}" height="10" rx="4" fill="#95623d"/><rect x="234" y="70" width="368" height="40" rx="5" fill="${c}"/><rect x="239" y="75" width="358" height="30" rx="3" fill="none" stroke="#ffffff66"/><text x="418" y="97" text-anchor="middle" font-size="23" letter-spacing="4" font-family="Georgia" font-weight="900" fill="#fff7e3">${d.brand}</text>${awning}
<text x="${cart ? 416 : 546}" y="${cart ? 221 : 192}" font-size="${cart ? 23 : 29}" text-anchor="middle">${d.icon}</text>
<g transform="translate(625 187)"><path d="M0 52L8 0H42L50 52" fill="#805d42"/><rect x="9" y="6" width="32" height="39" rx="2" fill="#25483d"/><text x="25" y="23" fill="#fff7dd" font-size="9" font-weight="bold" text-anchor="middle">${b.owned ? 'OPEN' : 'SOON'}</text><path d="M15 30h20m-17 6h14" stroke="#fff7dd" stroke-width="2"/></g>
<g class="car"><rect y="239" width="88" height="24" rx="7" fill="#df7146"/><path d="M10 242l14-19h35l17 19z" fill="#df7146"/><path d="M20 239l8-12h11v12zm24-12h13l10 12H44z" fill="#324f5d"/><circle cx="18" cy="263" r="9" fill="#24343e"/><circle cx="69" cy="263" r="9" fill="#24343e"/><rect x="80" y="244" width="8" height="7" rx="2" fill="#fff0ba"/></g></svg><div class=status>${b.owned ? '● ' + (full(b) ? 'Automated' : 'Owner operated') : 'New venture'} · ${b.locations} site${b.locations > 1 ? 's' : ''}</div>`;
}

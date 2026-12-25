// The city is a single, keyboard-accessible view. Each district links to
// live company data. Dialog refreshes preserve the player's scroll position.
let cityPage=0,crewPage=0;
const pages=['City map','People','Property','Rivals','Exchange','My life'];
function cityView(page=0,preserve=false){
  const top=preserve?$('dlg').scrollTop:0;
  cityPage=page;
  if(!preserve)crewPage=0;
  const nav=pages.map((title,j)=>`<button class="${page===j?'active':''}" onclick="cityView(${j})">${title}</button>`).join('');
  const content=[cityMap,peopleView,landView,rivalsView,stockView,lifeView][page]();
  modal('City Hall',`<div class="split wrap citytop"><span class="pill">Company <b id="cityCash"></b></span>
    <span class="pill orange">Personal ${money(S.city.wallet)}</span><b id="cityFlow" class="good"></b></div>
    <nav class="citynav">${nav}</nav><div id="district">${content}</div>`,'city');
  $('dlg').classList.add('city');
  $('dlg').scrollTop=top;cityLive();
}
function viewShop(i){closeDlg();selectShop(i)}
function cityLive(){
  if(panelName!=='city')return;
  $('cityCash').textContent=money(S.cash);
  $('cityFlow').textContent=money(idle())+'/s';
  if(cityPage===5)lifeLive();
  if(cityPage===4){
    stocks.forEach((q,j)=>{$('quote'+j).textContent=money(sharePrice(j))});
    $('portfolio').textContent=money(portfolioValue());
    $('nextprice').textContent=60-floor(S.city.market%60)+'s';
  }
  if(cityPage===3){
    $('pressure').textContent=pressureText();
    D.forEach((d,i)=>{if(biz(i).owned){
      $('share'+i).textContent=Math.round(marketShare(i)*100)+'%';
      $('bar'+i).style.width=marketShare(i)*100+'%';
      if(!biz(i).wonRival){
        $('rival'+i).disabled=!rivalOpen(i);
        $('rival'+i).textContent=rivalOpen(i)?'Acquire · '+money(acquisition(i)):'Staff all jobs · '+min(50,floor(biz(i).sold))+'/50 sales';
      }
    }});
  }
}
function building(color,height,kind){
  let windows='';
  for(let j=0;j<height;j++){
    for(let k=0;k<3;k++)windows+='<rect x="'+(21+17*k)+'" y="'+(56-10*j)+'" width="11" height="6" rx="1" fill="'+((k+j)%2?'#ffdf95':'#3e666b')+'"/>';
  }
  const roof=51-height*10;
  return `<svg viewBox="0 0 88 86" aria-hidden="true">
    <ellipse cx="45" cy="78" rx="42" ry="6" fill="#304f493d"/>
    <path d="M13 ${roof}h55v52H13z" fill="none"/>
    <rect x="13" y="${roof}" width="55" height="${78-roof}" fill="#fff1c8"/>
    <path d="M68 ${roof}l9 5V78H68Z" fill="#a58668"/>
    <rect x="10" y="${roof}" width="61" height="6" rx="2" fill="${color}"/>${windows}
    <path d="M20 66h14v12H20zm19 0h22v9H39z" fill="#345b5e"/>
    <path d="M15 59h51l5 7H10z" fill="${color}"/><path d="M17 62h50" stroke="#ffebc3" stroke-width="5" stroke-dasharray="6 7"/>
    ${kind?'<path d="M38 '+roof+'v-10h13l-5 3 5 4H39" fill="#da6a38" stroke="#94552e"/>':''}</svg>`;
}
function cityMap(){
  let sites=D.map((d,i)=>{
    const b=biz(i);
    return `<button class="block ${b.owned?'':'vacant'}" onclick="viewShop(${i})">
      ${building(b.owned?d.color:'#83938a',b.owned?1+b.level:1,b.manager)}
      <b>${d.icon} ${d.name}</b><small>${b.owned?b.locations+' sites · Tier '+(b.level+1):money(d.cost)}</small></button>`;
  });
  sites.splice(3,0,`<button class="block park" onclick="cityView(2)"><span class="parkicon">🌳</span><b>Land office</b><small>${S.city.land.filter(x=>x[0]).length} / 4 plots</small></button>`);
  let project=civic[S.built];
  return `<p>Choose a building to visit. Each evolution adds a floor. A flag means a manager is on duty.</p>
    <div class="districtMap">${sites.join('')}</div><div class="split wrap"><h3>Public works · ${S.built}/4</h3><b class="good">+${S.built*15}% base profit</b></div>
    <p>${project?project[0]+' · '+project[1]:'Every district is complete.'}</p>
    <div class="citycards">${civic.map(([name],j)=>`<div class="note">${j<S.built?'✓':j===S.built?'◆':'○'} ${name}</div>`).join('')}</div>
    ${project?'<button onclick="closeDlg();$(\'projects\').scrollIntoView({block:\'center\'})">View project requirements</button>':''}`;
}
function peopleView(){
  const i=S.selected,b=cur(),d=D[i];
  if(!b.owned||!sum(b.staff))return '<p>Hire your first employee in Operations, then come back to meet the team.</p>';
  const all=[];
  b.people.forEach((crew,j)=>crew.forEach((p,k)=>all.push({p,j,k})));
  crewPage=min(crewPage,floor((all.length-1)/6));
  const cards=all.slice(crewPage*6,crewPage*6+6).map(({p,j,k})=>`
    <div class="card">
      <div class="split"><b>${d.icons[j]} ${p.name}</b><span class="pill">${['Junior','Senior','Lead'][p.grade]}</span></div>
      <small>${d.roles[j]} · Skill ${p.trained}/3 · Morale ${morale(b,p)}%</small>
      <div class="meter"><i style="width:${morale(b,p)}%"></i></div>
      <div class="row"><button ${p.trained>=3?'disabled':''} onclick="developStaff(${i},${j},${k},false)">${p.trained>=3?'Trained':'Train '+money(staffCost(i,j,p,false))}</button>
      <button ${p.trained<=p.grade||p.grade===2?'disabled':''} onclick="developStaff(${i},${j},${k},true)">${p.grade===2?'Lead':'Promote '+money(staffCost(i,j,p,true))}</button></div>
    </div>`).join('');
  return `<h3>${d.name} · ${all.length} workers</h3>
    <p>Team pay takes ${(100*wageRate(b)).toFixed(1)}% of each sale. Higher pay raises morale and output. No wages accrue between sales. Managers have a separate hiring fee.</p>
    <div class="row">${['Lean','Standard','Generous'].map((n,j)=>`<button class="${b.pay===j?'primary':''}" onclick="changePay(${i},${j})">${n}</button>`).join('')}</div>
    <p>Training adds 23% of base speed per level. Each promotion requires training, adds 40% and increases team pay.</p>
    <div class="citycards">${cards}</div>
    ${all.length>6?'<div class="row"><button '+(!crewPage?'disabled':'')+' onclick="crewPage--;cityView(1,true)">Previous</button><button '+((crewPage+1)*6>=all.length?'disabled':'')+' onclick="crewPage++;cityView(1,true)">Next</button></div>':''}`;
}
function landView(){
  return `<h3>Land & logistics · ${money(rental())}/s rent</h3><p>Buy land and choose one use. Rentals generate cash even when closed. Supply facilities automatically deliver materials to both listed companies, increasing profit per sale. Sell for 70% of invested capital to change plans.</p>
  <div class="citycards">${estates.map(([name,base,rent,a,b,type,cargo],j)=>{
    const [kind,level]=S.city.land[j];
    const btn=(act,label)=>`<button onclick="parcel(${j},'${act}')">${label} · ${money(parcelCost(j,act))}</button>`;
    const per=rent*2**level*(hasAsset(3)?2:1);
    return `<div class="card"><div class="split"><b>${name}</b><span class="pill">${['Vacant','Owned','Rental',type][kind]}</span></div>
      ${kind!==3?'<p>Rent · '+money(per)+'/s</p>':''}
      ${kind!==2?'<p>'+type+' · '+cargo+'<br>'+D[a].name+' + '+D[b].name+'<br>+'+(5+level*2.5)+'% per sale</p>':''}
      ${kind===0?btn('buy','Buy lot'):kind===1?btn('rent','Build rental')+btn('supply','Build '+type):level<3?btn('upgrade',kind===2?'Double rent':'Add 2.5 points'):'<small>Fully developed</small>'}
      ${kind===3&&!S.parcelSpec[j]?btn('specialize','Specialize route · pairs both firms'):kind===3?'<small>Specialized · +1.5% when both firms are open</small>':''}
      ${kind?btn('sell','Sell') :''}</div>`;
  }).join('')}</div>`;
}
function pressureText(){
  return ['Normal trading','Rival coupons','Rival clearance','Quieter streets'][floor(S.city.market/120)%4]+' · next change in '+sec(120-floor(S.city.market%120));
}
function rivalsView(){
  return `<h3 id="pressure"></h3><p>Market share sets available customer demand. Compete with pricing, brand upgrades or loyalty campaigns. After 50 sales and a full team, buying the rival adds one location and captures all local demand.</p>
    <div class="citycards">${D.map((d,i)=>{
      let b=biz(i);
      return !b.owned?'':`<div class="card"><div class="split"><b>${d.icon} ${d.name}</b><b class="good" id="share${i}"></b></div>
      <div class="meter"><i id="bar${i}"></i></div><small>${rivals[i]} · ${b.wonRival?'Acquired':'Rival'}</small>
      ${b.wonRival?'<small>Lasting perk · full local demand and quiet rival campaigns.</small>':`<button ${b.loyalty>=4?'disabled':''} onclick="compete(${i},false)">${b.loyalty>=4?'Loyalty maxed':'Loyalty +4.5 pts · '+money(d.price*12*2**b.loyalty)}</button>
      <button ${rivalPressureOpen(i)?'':'disabled'} onclick="pressureRival(${i})">${rivalPressureOpen(i)?'Pressure campaign · '+money(ceil(d.price*8)):'Pressure unlocks at 20 sales'}</button>
      <button ${rivalTalkOpen(i)&&b.deal<2?'':'disabled'} onclick="negotiateRival(${i})">${b.deal>=2?'Truce signed':rivalTalkOpen(i)?'Negotiate truce · '+money(ceil(acquisition(i)*.4)):'Negotiate after 35 sales and 2 loyalty'}</button>
      <button id="rival${i}" onclick="compete(${i},true)"></button>`}</div>`;
    }).join('')}</div>`;
}
function stockView(){
  return `<div class="split"><h3>Holdings · <span id="portfolio"></span></h3><b class="good">+${money(dividends())}/s dividends</b></div>
    <p>Fictional companies. Quotes update every game minute, next in <b id="nextprice"></b>. Sales carry a 2% fee. Dividends are paid on each share at a fixed rate.</p>
    ${stocks.map(([name,code,p,v,y],j)=>`<div class="card">
    <div class="split"><b>${code} · ${name}</b><b id="quote${j}"></b></div><small>${num(S.city.shares[j])} shares · ${money(p*y)}/s each</small>
    <div class="row">${[1,10,100,-1,-10,-100].map(n=>`<button ${n<0&&S.city.shares[j]<-n?'disabled':''} onclick="trade(${j},${n})">${n<0?'Sell':'Buy'} ${Math.abs(n)}</button>`).join('')}</div></div>`).join('')}
    <h3>Public offering</h3><p>${S.city.listed?'Public shareholders receive 15% of operating profits.':'Own three businesses to sell 15% of future operating profits for three minutes of base operating profit upfront. Rent and dividends stay yours.'}</p>
    ${S.city.listed?'':'<button class="dark" '+(owned()<3||!offering()?'disabled':'')+' onclick="listCompany()">Go public · '+money(offering())+'</button>'}`;
}
// The estate reflects owned items, including those kept after an exit.
function estateScene(){
  const home=hasAsset(3), cottage=hasAsset(1);
  const ink=STREET_OUT;
  const windowRow=(x,y,n)=>Array.from({length:n},(_,k)=>'<rect x="'+(x+18*k)+'" y="'+y+'" width="11" height="15" rx="1" fill="'+STREET_LAMP+'" '+ink+'/>').join('');
  const boat=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'
    +'<path fill="'+STREET_CREAM+'" '+ink+' d="M0 0h92L75 11H14z"/>'
    +'<path fill="'+STREET_SKIN+'" '+ink+' d="M6 5h78L74 12H14z"/>'
    +'<path fill="'+STREET_PAPER+'" '+ink+' d="M20 0l8-13h26L69 0"/>'
    +'<path fill="'+STREET_GLASS+'" '+ink+' d="M28-3l3-7h21l10 7"/>'
    +'<path d="M-6 16h78m-52 5h25" stroke="'+STREET_SKYLINE+'" stroke-width="2"/></g>';
  const tree=x=>'<g><path d="M'+x+' 86V52" stroke="'+STREET_TIMBER+'" stroke-width="6" '+ink+'/>'
    +'<path fill="'+STREET_LEAF+'" '+ink+' d="M'+x+' 22l-22 61h9l-13 24h52l-13-24h9z"/></g>';
  const wall=home?STREET_PAPER:cottage?STREET_PAVE:STREET_SKYLINE;
  return `<svg class="shore" viewBox="0 0 640 184" role="img" aria-label="Lakeside estate with ${S.city.assets.length} purchases">
    <defs><linearGradient id="lakesky" x2="0" y2="1"><stop stop-color="${STREET_SKY}"/><stop offset="1" stop-color="${STREET_PAPER}"/></linearGradient></defs>
    <rect width="640" height="120" fill="url(#lakesky)"/><circle cx="78" cy="40" r="28" fill="${STREET_LAMP}" ${ink}/>
    <path fill="${STREET_SKYLINE}" d="M0 70L90 22l80 41 120-23 130 43 145-42 75 18v60H0"/>
    ${hasAsset(7)?`<path fill="${STREET_SLATE}" ${ink} d="M539 99V41h25V17h45v82"/>${windowRow(570,24,2)}${windowRow(570,46,2)}${windowRow(570,68,2)}`:''}
    <path fill="${STREET_LEAF}" d="M0 66Q156 32 315 82T640 69v41H0"/>
    <path fill="#217e91" d="M0 98h640v86H0z"/><path stroke="${STREET_SKYLINE}" stroke-width="3" d="M360 115h43m81-8h55m-110 18h40m88 43h53m-303-3h77m104-19h43"/>
    <path fill="${STREET_GRASS}" d="M0 94L268 78l104 44-90 62H0"/><path fill="${STREET_PAVE}" d="M0 143l270-13 45 54H0"/>
    <path fill="${STREET_TIMBER}" ${ink} d="M301 130h105v10H301z"/>
    <path fill="${STREET_TIMBER}" ${ink} d="M308 140h6v16h-6zm86 0h6v16h-6z"/>
    ${[16,47,281,305].map(tree).join('')}
    <g transform="translate(79 0)"><rect y="74" width="132" height="53" fill="${wall}" ${ink}/>
    <path fill="${STREET_SLATE}" ${ink} d="M-12 78L15 49h102l27 29z"/>${windowRow(12,88,2)}${windowRow(89,88,2)}
    <path fill="${STREET_GLASS}" ${ink} d="M55 127V89h23v38"/>
    <path d="M8 80h18" stroke="${STREET_CREAM}" stroke-width="3"/>
    ${home?'<path fill="'+STREET_CREAM+'" '+ink+' d="M27 77V40L66 9l39 31v37"/><path fill="'+STREET_SLATE+'" '+ink+' d="M19 43L66 7l47 36-8 6L66 18 27 49z"/>'+windowRow(43,43,3):''}
    ${cottage?'<path stroke="'+STREET_CREAM+'" stroke-width="5" d="M0 82h132M5 82v42m122-42v42"/>':''}</g>
    ${hasAsset(5)?'<path fill="'+STREET_BRICK+'" '+ink+' d="M218 128V87l26-20 27 20v41"/><path fill="'+STREET_LAMP+'" '+ink+' d="M226 128V97h36v31"/>':''}
    ${hasAsset(0)?'<g transform="translate(26 155)"><circle r="8" fill="'+STREET_SLATE+'" '+ink+'/><circle cx="32" r="8" fill="'+STREET_SLATE+'" '+ink+'/><path stroke="'+STREET_LAMP+'" stroke-width="6" fill="none" d="M0 0l7-13 9 12h10l6-22h-9"/><path d="M0 0l7-13 9 12h10l6-22h-9" fill="none" '+ink+'/></g>':''}
    ${hasAsset(2)?'<path fill="#b94e39" '+ink+' d="M120 158v-17l26-5 14-17h39l18 17 25 6v16"/><path fill="'+STREET_GLASS+'" '+ink+' d="M155 136l9-13h33l13 13"/><circle cx="145" cy="157" r="11" fill="'+STREET_SLATE+'" '+ink+'/><circle cx="219" cy="157" r="11" fill="'+STREET_SLATE+'" '+ink+'/>':''}
    ${hasAsset(6)?boat(345,147,.85):''}
    ${hasAsset(8)?'<path fill="'+STREET_WHITE+'" '+ink+' d="M502 116l12-29h35l35 29"/>'+boat(462,134,1.65):''}
    ${hasAsset(4)?'<path fill="'+STREET_WHITE+'" '+ink+' d="M339 33l-14-16h10l19 12h55q26 5 0 10h-37l-32 20h-12l19-20h-15z"/>':''}
  </svg>`;
}
function wealthGoal(){
  return S.city.goal??luxuries.map((_,i)=>i).filter(i=>!hasAsset(i)).sort((a,b)=>luxuries[a][2]-luxuries[b][2])[0];
}
function pinGoal(j){
  if(!Number.isInteger(j)||!luxuries[j]||hasAsset(j))return;
  S.city.goal=j;save();cityView(5);
}
function lifeLive(){
  const amount=Number($('draw').value), valid=Number.isFinite(amount)&&amount>0&&amount<=S.cash;
  $('drawButton').disabled=!valid;
  $('afterDraw').textContent=valid?'After transfer · Company '+money(S.cash-amount)+' · Wallet '+money(S.city.wallet+amount):amount>S.cash?'Company needs '+money(amount-S.cash)+' more.':'Enter a positive amount.';
  const j=wealthGoal();
  if(j==null)return;
  const gap=max(0,luxuries[j][2]-S.city.wallet), left=max(0,gap-S.cash), pace=idle();
  $('goalPlan').textContent=!gap?'Ready to purchase':!left?'Enough company cash to cover the gap':money(left)+' more in company cash'+(pace>0?' · ~'+sec(ceil(left/pace))+' at current idle rate':'');
}
function requestDraw(){
  const amount=Number($('draw').value);
  if(amount>0&&amount<=S.cash&&confirm('Move '+money(amount)+' into your personal wallet? This cannot be reversed. The company will have about '+money(S.cash-amount)+' left.'))drawCash(amount);
}
function lifeView(){
  const wallet=S.city.wallet, goal=wealthGoal(), worth=wallet+sum(S.city.assets.map(i=>luxuries[i][2]));
  const ownedCount=S.city.assets.length, target=luxuries[goal], gap=target?max(0,target[2]-wallet):0;
  const purchase=j=>`<button class="primary" onclick="buyAsset(${j})">Buy · ${money(luxuries[j][2])}</button>`;
  return `<div class="life">
    <div class="split wrap"><h3>Lake Norman</h3><b>${ownedCount} / ${luxuries.length} collected</b></div>
    ${estateScene()}
    <div class="split wrap lifeMeta"><b>Wallet · ${money(wallet)}</b><span>Wallet + purchases · ${money(worth)}</span></div>
    <p>Keep your wallet and all perks when you sell the empire. Purchases count at cost and cannot be resold.</p>
    ${target?`<div class="lifeGoal"><div class="label">Savings goal</div><h3>${target[0]} ${target[1]} · ${money(target[2])}</h3>
    <p>${target[3]}</p><div class=meter><i style="width:${min(100,wallet/target[2]*100)}%"></i></div>
    <p id="goalPlan"></p>${gap?`<button onclick="$('draw').value=${gap};lifeLive()">Fill amount · ${money(gap)}</button>`:purchase(goal)}</div>`:'<div class=note>Estate complete · All nine perks are active.</div>'}
    <h3>Pay yourself</h3><p>Transfers are one-way. Leave company cash for staff and expansion.</p>
    <div class="lifeButtons"><input aria-label="Amount to withdraw" id="draw" type="number" min="0" step="any" oninput="lifeLive()" value="${min(gap||300,floor(S.cash))}"><button id="drawButton" class="primary" onclick="requestDraw()">Transfer</button></div>
    <p id="afterDraw"></p>
    <h3>Personal collection</h3><div class="lifeGrid">
    ${luxuries.map((_,j)=>j).sort((a,b)=>luxuries[a][2]-luxuries[b][2]).map(j=>{
      const [icon,name,cost,desc]=luxuries[j];
      return `<article><b>${icon} ${name}</b><p>${desc}</p>
      ${hasAsset(j)?'<b class="good">✓ Owned · '+money(cost)+'</b>':j===goal?'<b>Current goal · '+money(cost)+'</b>':wallet>=cost?purchase(j):`<button onclick="pinGoal(${j})">Set goal · ${money(cost)}</button>`}</article>`;
    }).join('')}</div></div>`;
}

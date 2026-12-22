const $ = (id)=>document.getElementById(id), D = [
    [
        'Coffee Cart',
        '☕',
        'DAILY GRIND',
        '#20755a',
        '#d6eadb',
        0,
        10,
        1,
        [
            'Grind beans',
            'Brew coffee',
            'Serve coffee'
        ],
        [
            'Grinder',
            'Barista',
            'Cashier'
        ],
        [
            'Ground beans',
            'Brewed cups',
            'Cups sold'
        ],
        [
            '🫘',
            '☕',
            '💵'
        ],
        [
            30,
            55,
            80
        ],
        [
            'Burr mill',
            'Espresso rig',
            'Mobile orders'
        ],
        [
            'Corner Café',
            'Coffee House',
            'Coffee Franchise'
        ],
        'Office breakfast'
    ],
    [
        'Pizza Shop',
        '🍕',
        'SLICE & CO',
        '#b94e39',
        '#ffe2ce',
        650,
        42,
        .8,
        [
            'Prep dough',
            'Bake pizza',
            'Deliver pizza'
        ],
        [
            'Prep cook',
            'Chef',
            'Driver'
        ],
        [
            'Dough balls',
            'Hot pizzas',
            'Orders sold'
        ],
        [
            '🌾',
            '🍕',
            '🛵'
        ],
        [
            150,
            240,
            340
        ],
        [
            'Dough mixer',
            'Brick oven',
            'Delivery fleet'
        ],
        [
            'Pizzeria',
            'Italian Bistro',
            'Pizza Chain'
        ],
        'Stadium catering'
    ],
    [
        'Auto Garage',
        '🔧',
        'MOTORWORKS',
        '#3f6a9b',
        '#ddeafa',
        5800,
        245,
        .65,
        [
            'Inspect car',
            'Repair car',
            'Hand over'
        ],
        [
            'Inspector',
            'Mechanic',
            'Advisor'
        ],
        [
            'Inspections',
            'Ready cars',
            'Cars returned'
        ],
        [
            '🔎',
            '🔧',
            '🚗'
        ],
        [
            900,
            1450,
            2100
        ],
        [
            'Diagnostics',
            'Vehicle lifts',
            'Service desk'
        ],
        [
            'Repair Center',
            'Dealership',
            'Automotive Group'
        ],
        'City fleet service'
    ],
    [
        'Construction',
        '🏗️',
        'FOUNDATION',
        '#b5722e',
        '#f6e3bc',
        48000,
        1850,
        .48,
        [
            'Plan build',
            'Build home',
            'Close sale'
        ],
        [
            'Estimator',
            'Builder',
            'Sales agent'
        ],
        [
            'Plans',
            'New homes',
            'Closings'
        ],
        [
            '📐',
            '🏠',
            '🔑'
        ],
        [
            5900,
            11000,
            15500
        ],
        [
            'Drafting suite',
            'Crane fleet',
            'Sales center'
        ],
        [
            'Home Builder',
            'Regional Developer',
            'National Builder'
        ],
        'Lakeside subdivision'
    ],
    [
        'Hotel',
        '🏨',
        'GRAND BAY',
        '#785885',
        '#ecdef3',
        380000,
        12500,
        .4,
        [
            'Clean room',
            'Check in',
            'Check out'
        ],
        [
            'Housekeeper',
            'Host',
            'Concierge'
        ],
        [
            'Clean rooms',
            'Guests',
            'Stays sold'
        ],
        [
            '🛏️',
            '🛎️',
            '💳'
        ],
        [
            45000,
            80000,
            125000
        ],
        [
            'Laundry',
            'Booking system',
            'Express desk'
        ],
        [
            'Luxury Hotel',
            'Resort',
            'Hotel Collection'
        ],
        'Conference weekend'
    ],
    [
        'Tech Studio',
        '💻',
        'NOVA LABS',
        '#217e91',
        '#ccedf3',
        3500000,
        97000,
        .35,
        [
            'Design app',
            'Write code',
            'Sell license'
        ],
        [
            'Designer',
            'Developer',
            'Sales rep'
        ],
        [
            'Designs',
            'Apps',
            'Licenses'
        ],
        [
            '🎨',
            '💻',
            '📈'
        ],
        [
            400000,
            750000,
            1200000
        ],
        [
            'Design suite',
            'Cloud tools',
            'Sales platform'
        ],
        [
            'Software Firm',
            'Tech Campus',
            'Global Platform'
        ],
        'Enterprise rollout'
    ],
    [
        'Space Industry',
        '🚀',
        'ORBITAL',
        '#454e77',
        '#d9e1fc',
        32000000,
        850000,
        .25,
        [
            'Research',
            'Assemble',
            'Launch'
        ],
        [
            'Scientist',
            'Engineer',
            'Director'
        ],
        [
            'Flight plans',
            'Rockets',
            'Missions'
        ],
        [
            '🔬',
            '🛰️',
            '🚀'
        ],
        [
            3600000,
            6800000,
            10500000
        ],
        [
            'Research lab',
            'Hangar',
            'Mission control'
        ],
        [
            'Launch Company',
            'Orbital Network',
            'Space Conglomerate'
        ],
        'Satellite deployment'
    ]
].map(([name, icon, brand, color, tint, cost, price, speed, jobs, roles, items, icons, hire, tools, levels, client])=>({
        name,
        icon,
        brand,
        color,
        tint,
        cost,
        price,
        speed,
        jobs,
        roles,
        items,
        icons,
        hire,
        tools,
        levels: [
            name,
            ...levels
        ],
        client
    }));
const key = 'mainstreet-empire-3', floor = Math.floor, ceil = Math.ceil, min = Math.min, max = Math.max, now = ()=>Date.now(), sum = (a)=>a.reduce((x, y)=>x + y, 0), range = [
    0,
    1,
    2
], money = (n)=>{
    for (let [v, u] of [
        [
            1e18,
            'Qi'
        ],
        [
            1e15,
            'Q'
        ],
        [
            1e12,
            'T'
        ],
        [
            1e9,
            'B'
        ],
        [
            1e6,
            'M'
        ],
        [
            1e3,
            'K'
        ]
    ])if (n >= v) return '$' + +(n / v).toFixed(2) + u;
    return '$' + +n.toFixed(2);
}, num = (n)=>floor(n + 1e-7).toLocaleString('en-US'), sec = (n)=>Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
const fresh = (i)=>({
        ...department(),
        owned: i === 0,
        staff: [
            0,
            0,
            0
        ],
        gear: [
            0,
            0,
            0
        ],
        stock: [
            0,
            0
        ],
        manager: false,
        auto: false,
        level: 0,
        marketing: 0,
        locations: 1,
        sold: 0,
        earned: 0,
        mode: 1,
        spec: 0,
        pulse: 0,
        ready: 0,
        autoAt: 0,
        learnUntil: 0
    });
const initial = ()=>({
        city: founder(),
        biz: D.map((_, i)=>fresh(i)),
        cash: 0,
        earned: 0,
        totalEarned: 0,
        selected: 0,
        claimed: [],
        prestige: 0,
        boostUntil: 0,
        boostReady: 0,
        stars: 0,
        won: 0,
        tech: [
            0,
            0,
            0,
            0
        ],
        order: null,
        reserve: 0,
        time: now(),
        news: [],
        cycle: 0,
        built: 0,
        project: null,
        reputation: 0,
        momentumUntil: 0,
        event: null,
        eventReady: 0,
        eventHist: {
            worker: '',
            type: ''
        },
        eventTurn: 0,
        hireSerial: 0,
        departed: [],
        legacy: '',
        parcelSpec: [
            0,
            0,
            0,
            0
        ]
    });
let S = initial(), tab = 0, dirty = true, last = now(), toastid, away = '', pending = null, panelName = '', paused = false;
const biz = (i)=>S.biz[i], cur = ()=>biz(S.selected), owned = ()=>S.biz.filter((b)=>b.owned).length, managers = ()=>S.biz.filter((b)=>b.manager).length, team = ()=>sum(S.biz.map((b)=>sum(b.staff))) + managers(), locations = ()=>sum(S.biz.map((b)=>b.owned ? b.locations : 0)), full = (b)=>b.staff.every((x)=>x > 0);
const specs = [
    [
        'Maya',
        'Operations',
        '+35% processing speed across all three tasks. Activate double speed for 30s.'
    ],
    [
        'Theo',
        'Sales',
        '+35% demand. Activate double demand for 30s.'
    ],
    [
        'June',
        'Finance',
        '+20% profit per sale. Activate double profit for 30s.'
    ]
];
const research = [
    [
        'Training',
        'Every worker produces 15% faster.'
    ],
    [
        'Brand studio',
        'Increase customer demand by 20%.'
    ],
    [
        'Procurement',
        'Cut hiring and equipment costs by 8%, up to 40%.'
    ],
    [
        'Founder school',
        'Add one unit to every manual click.'
    ]
];
const benefits = [
    'Coffee breaks → Pizza staff +25% speed',
    'Catering → Garage demand +30%',
    'Fleet service → Construction speed +25%',
    'Development → Hotel profit +25%',
    'Conference space → Tech demand +30%',
    'Software → Space staff +25%',
    'Satellites → All profit +20%'
];
const link = (i)=>biz(i).owned && biz(i).level > 0, cap = (i)=>30 * (biz(i).level + 1) * biz(i).locations, batch = (i, j)=>ceil(1.7 ** biz(i).gear[j] * (1 + biz(i).level)) + S.tech[3] + Number(hasAsset(0));
const hcost = (i, j)=>ceil(D[i].hire[j] * 1.65 ** biz(i).staff[j] * (1 - .08 * S.tech[2])), gcost = (i, j)=>ceil(D[i].hire[j] * 2.5 * 2.25 ** biz(i).gear[j] * (hasAsset(5) ? .85 : 1) * (1 - .08 * S.tech[2])), mcost = (i)=>ceil(D[i].price * 18 * 2.25 ** biz(i).marketing * (hasAsset(6) ? .8 : 1)), ecost = (i)=>ceil(D[i].price * 110 * 4.2 ** biz(i).level), lcost = (i)=>ceil(D[i].price * 175 * 1.85 ** (biz(i).locations - 1) * (hasAsset(7) ? .85 : 1)), bossCost = (i)=>ceil(D[i].price * 65 * (hasAsset(8) ? .75 : 1));
const civic = [
    [
        'Market square',
        'Weekend stalls bring foot traffic to every storefront.',
        [
            [
                0,
                90
            ],
            [
                1,
                45
            ]
        ],
        3,
        1800
    ],
    [
        'Waterfront park',
        'Build a park and run its shuttle service.',
        [
            [
                0,
                200
            ],
            [
                2,
                70
            ],
            [
                3,
                35
            ]
        ],
        5,
        75000
    ],
    [
        'Convention center',
        'Coordinate catering, guest rooms and digital passes.',
        [
            [
                1,
                350
            ],
            [
                4,
                95
            ],
            [
                5,
                50
            ]
        ],
        7,
        4500000
    ],
    [
        'Launch district',
        'Build a working spaceport and visitor center.',
        [
            [
                2,
                480
            ],
            [
                3,
                220
            ],
            [
                5,
                120
            ],
            [
                6,
                75
            ]
        ],
        10,
        85000000
    ]
];
function startProject() {
    advance(now());
    let p = civic[S.built];
    if (!p || S.project || !p[2].every(([i])=>biz(i).owned)) return;
    S.project = p[2].map(()=>0);
    log(p[0] + ' started. Normal sales also count toward the build.');
    refresh();
}
function civicSale(i, n) {
    if (!S.project) return;
    let [name, desc, needs, stars, cash] = civic[S.built];
    needs.forEach(([k, q], j)=>{
        if (i === k) S.project[j] = min(q, S.project[j] + n);
    });
    if (needs.every(([k, q], j)=>S.project[j] >= q - 1e-6)) {
        S.project = null;
        S.built++;
        S.cash += cash;
        S.stars += stars;
        log(name + ' completed • +' + stars + ' ★ and ' + money(cash));
        toast('City upgraded! +15% permanent base profit');
        street(S.selected);
    }
}
function projectCard() {
    let p = civic[S.built], box = $('projects'), top = '<div class="split"><span class=label>City projects</span><b class=good>' + S.built + '/4</b></div>';
    if (!p) {
        box.innerHTML = top + '<h3>City complete</h3><p>+60% permanent profit.</p>';
        return;
    }
    let [name, desc, needs, stars, cash] = p, unlocked = needs.every(([i])=>biz(i).owned);
    let html = top + '<h3 style="margin:8px 0">' + name + '</h3><p>' + desc + '</p>' + needs.map(([i, q], j)=>'<small style="margin-top:8px">' + D[i].icon + ' ' + D[i].name + ' · ' + (S.project ? num(S.project[j]) + ' / ' : '') + q + '</small>' + (S.project ? '<div class=meter><i style="width:' + 100 * S.project[j] / q + '%"></i></div>' : '')).join('') + '<div class=sep></div><b class=good>' + money(cash) + ' + ' + stars + ' ★</b><small>+15% permanent base profit</small>' + (S.project ? '<small>Sales count automatically.</small>' : unlocked ? '<button class="primary full" onclick="startProject()">Start project</button>' : '<small>Open all listed businesses to start.</small>');
    if (box.dataset.html !== html) {
        box.innerHTML = html;
        box.dataset.html = html;
    }
}

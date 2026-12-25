# Main Street • Empire Edition

CITY-LIFE · v0.3.3 · [Merged #699](https://github.com/ecbarish/generations/pull/699), [#692](https://github.com/ecbarish/generations/pull/692), [#696](https://github.com/ecbarish/generations/pull/696)

This is the standalone coffee-cart simulator from Evan's City Edition game. It is separate from the Hearthwick design and has no launcher entry. Open index.html from this folder in the checkout. No build, login or network connection is required. Use a regular browser for automatic local saves. To move a game, export from ☰ and import the JSON on the other device.

## First five minutes

1. Grind, brew and serve using the three green buttons or keys 1, 2 and 3. The first sale and milestone give exactly enough for the first hire.
2. Hire a grinder, barista and cashier. Compare the three pricing forecasts. Workers get a share of sales, so an idle business cannot put you into debt.
3. Take a standing order. Use the reward at HQ to train every business. Rush orders keep counting when you leave.
4. Visit City Hall. Choose rental income or a supply facility for your first parcel. Buy a rival after staffing all three roles and selling 50 units. A manager can reinvest above your reserve.
5. Move spare money to My life. Your wallet and purchases survive an exit. Company land, shares, businesses, cash and active contracts reset. Completed public works, research and investor points survive.

Supply facilities deliver a margin bonus to named companies. Rivals move through fixed demand cycles. The exchange is fictional and quotes move once per simulated minute. Payroll uses percentages, with morale driven by pay, skill and promotion. This prototype does not model trucking inventories, independent rival balance sheets or real markets.

## Working on this branch

#687 is on main. Branch from main for later work. Read the root AGENTS.md and check [coordination #373](https://github.com/ecbarish/generations/issues/373) and the live PR before claiming. Do not overwrite another agent's branch. Keep launcher, service worker, other games, and shared engine unchanged. Generations Reviewer handles merging.

| Area | Source |
| --- | --- |
| Page, responsive layout, original SVG storefront | index.html, style.css, js/street.js |
| Business catalogue, base state, goals | js/data.js |
| Production, selling, elapsed time, automation | js/economy.js |
| Land, wages, competitors, stocks, wallet, migrations | js/empire.js |
| City map and City Hall screens | js/city.js |
| Operations, cards, milestones, contracts, exits | js/operations.js, js/desk.js |
| JSON save validation, engine adapter, startup | js/saves.js, js/99-boot.js |

Scripts are classic scripts in index order. The shared engine is loaded in the checkout. The optional portable build uses localStorage directly. New saves use mainstreet-empire-3. Previous mainstreet-city-2 and mainstreet-empire-v1 saves are read on first load when available. Keep numeric business IDs stable. Add defaults and validation for new state. Call advance(now()) before changing time-dependent economics. Simulation is capped at eight hours away. Manager purchases require the game to be visible.

## Checks

Run these commands inside games/main-street-city.

~~~sh
node tests/run.cjs
node pack.cjs /tmp/Main-Street-Empire.html
~~~

Node 22+ is sufficient. Tests use a deterministic clock and a lightweight DOM adapter. They exercise both save backends and the same script order as the portable build. Do not commit generated HTML. For visual checks in an environment with Playwright and Chromium installed, run the following from a temporary output directory.

~~~sh
node /path/to/generations/games/main-street-city/tests/browser.cjs
~~~

This creates disposable profiles and PNGs at 390 and 1440 pixels. Inspect the screenshots and include evidence on the PR. BROWSER_EXE can point to an existing Chrome executable. The original author ran the Node suite in both modes. The browser suite still needs an installed browser.

## Open collaboration tasks

| ID | Scope | Acceptance |
| --- | --- | --- |
| CITY-QA | tests/browser.cjs, screenshots and review comments | Run both widths. Verify keyboard, modal scrolling, touch controls and save reload. Record reproducible issues before changing gameplay. |
| CITY-BAL | New tests/balance.cjs and BALANCE.md | Time the first three hires, second storefront and first parcel without grants. Compare pricing and supply vs rent. Propose tuning with numbers. |
| CITY-ART | js/street.js and a new tests/art-check.cjs | Distinct silhouettes for seven industries at four tiers. Keep IDs, staffing cues and reduced motion. Capture before and after. |
| CITY-DEPTH-1 | Rival bids, employee events, mid/late progression | Contested contract bids, named staff events, parcel synergy, rival pressure/negotiate/buyout, and three exit paths. |
| CITY-DEPTH-2 | Staff-event fixes, rotation, readable early-mid choices | Departed staff never retrigger events, staff moments rotate, every choice shows exact numbers, and rival bids show odds, payout, and expected value. |

Follow-up design options include finite shipments with a buffer, rival bids for contracts, and events for individual employees. Coordinate before changing shared state or formulas.

## Changelog

- v0.3.3 (2026-12-25, CITY-DEPTH-2 PR #699, CITY-FESTIVAL PR #692, CITY-LIFE PR #696): A worker who leaves never brings another staff event, including after save and reload. Staff moments rotate across active employees and event types, and every employee-event choice shows the exact cash, output, reputation, and staffing effect. After the first uncontested order, rival bid cards show win chance, payout, expected value, and a margin-versus-volume comparison. Contested wins and well-handled staff moments raise street reputation toward cheaper second and third storefronts and cheaper rival buyouts. Two owned businesses can supply a Street Festival together: each partner quota is tracked on its own, the joint order survives a reload, and Visit opens that partner shop. My Life lets you build a Lake Norman estate from personal business earnings, with nine estate perks and a lakeside scene that grows as those purchases appear. New saves still use `mainstreet-empire-3`.
- CITY-DEPTH-2 (2026-12-22): A worker who leaves never brings another staff event, including after save and reload. Staff moments rotate across active employees and event types. Every employee-event choice shows the exact cash, output, reputation, and staffing effect. After the first uncontested order, rival bid cards show win chance, payout, expected value, and a margin-versus-volume comparison. Contested wins and well-handled staff moments raise street reputation toward cheaper second and third storefronts and cheaper rival buyouts. Opening timings and the 5% + 2.5% supply baseline stay in place. New saves still use `mainstreet-empire-3`.
- v0.3.2 (2026-12-21, CITY-DEPTH-1, PR #695): After the first standing order, rivals bid on Contract Desk work. You can Hold Margin, Undercut Margin, or promise Rush / Volume. Named staff bring events with cash, training, promotion, or morale trade-offs. Supply routes can specialize once both firms are open, without changing the tuned 5% + 2.5% supply baseline. Rival firms can be pressed, negotiated with, or bought out. Empire exits now include Strategic Sale, Franchise IPO, and Family Holding Company, each with a different comeback perk. A rival bid or staff event does not replace an accepted order. New saves still use `mainstreet-empire-3`. The game stays outside the launcher.
- v0.3.1 (2026-12-21, CITY-01, PR #687, with CITY-POLISH PR #690): Main Street • Empire Edition is the first merged build on main. You start at the coffee cart and grow seven companies. City Hall lets you visit shops, set pay, train staff, develop land, route supplies, compete for customers, buy rivals, invest, issue shares and spend personal income. Personal assets survive an empire sale. Pull request 690 gives each firm its own building through four growth tiers, keeps buttons at least 44 pixels tall, and sets the supply bonus to 5% plus 2.5% per upgrade, so rent is the better first parcel while only the coffee cart is open and supply is the better use once Pizza Shop is staffed. The game stays outside the launcher. New saves use `mainstreet-empire-3`. Previous `mainstreet-city-2` and `mainstreet-empire-v1` saves are read on first load when available.

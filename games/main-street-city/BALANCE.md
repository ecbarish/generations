# Main Street • Empire Edition balance

CITY-BAL measured the opening and then applied the approved supply-bonus tuning. The numbers below come from `node tests/balance.cjs` after `supply()` changed from `0.18 + 0.09 * level` to `0.05 + 0.025 * level`. The harness boots the real scripts and calls `work`, `transact`, `advance`, `parcel`, `board`, `accept`, and `study`. It never assigns `S.cash`. Milestone bonuses, the standing-order reward, and the Training star are the game's own payouts.

`tests/run.cjs` does not launch this file. It still runs the scenario suite. Run both commands from `games/main-street-city`.

## Assumptions

The portable script order is the simulation. The shared engine is not loaded. A parity run of the opening hires with the real `paint` path matched the stubbed run, so the later runs skip drawing and keep the same economy calls.

Normal play speed is one game millisecond to one real millisecond. `advance` spends wall-clock time, and the page has no faster clock. The live loop in `js/99-boot.js` is 250ms, so the player acts on that tick. At the opening tick the player grinds, brews, and serves once, then hires if the cash is there. After that, each tick is one pass of the three buttons on any shop that is still missing a role, then any purchase the path allows. Hiring stops at one worker per role. Pay stays on the default Standard wage. Pricing stays on Standard except in the pricing comparison.

The README path takes the standing order as soon as the coffee cart has all three roles, buys Training when that order pays its star, and visits City Hall before it opens the pizza shop. A second path opens the pizza shop before it will buy land. A third path never takes the order and never buys land. Shop-first, which may buy the parcel whenever it is affordable, ended on the same clock as the README rent path, because the lot costs less than the shop and is bought first.

The first parcel is the finished City Hall choice, Orchard Lane built as a rental or as a supply facility, not the vacant lot by itself. The lot is purchased on the way and is listed in the event times below.

Facility comparisons wait, with no other purchases, until the cash can pay the lot and the supply building, which is the more expensive use. Both uses are then bought on copies of that same moment. Payback is the first millisecond when the buyer's sales plus rent, minus the unsold twin's sales plus rent, cover the price that was paid. The 30-minute net is that same income gap minus the price. Milestone cash is not part of the net. Later parcels use the same test after every business that facility serves has one worker in each role.

Long idle waits use one `advance` per stretch. A 10-second check after hire 3 matched 40 real ticks: both ended at $195.30, which is also $9.30/s times 10 seconds.

## Headline timings

| Milestone | Path | Game clock | Real minutes | Cash after | Idle $/s |
| --- | --- | ---: | ---: | ---: | ---: |
| Hire 1 | all | 0:00.000 | 0 | $35 | 0 |
| Hire 2 | all | 0:00.750 | 0.0125 | $7.90 | 0 |
| Hire 3 | all | 0:02.750 | 0.045833 | $102.30 | 9.3 |
| First parcel, rental | README, rent before the shop | 0:38.250 | 0.6375 | $0.45 | 10.4 |
| First parcel, supply | README, supply before the shop | 0:44.750 | 0.745833 | $192.90 | 11.22975 |
| Second storefront | README rent path | 1:12.750 | 1.2125 | $300.31 | 11.795 |
| Second storefront | README supply path | 1:25.500 | 1.425 | $300.51 | 11.22975 |
| Second storefront | Shop, then the rental | 0:44.750 | 0.745833 | $394.90 | 10.695 |
| Second storefront | No order and no parcel | 1:01.750 | 1.029167 | $301.00 | 9.3 |

Hire 1 is the opening click. One cup sells for $10, the First sale bonus adds $20, and the $30 grinder hire is exactly covered. The Helping hand bonus then leaves $35. That match is what the README describes, and these constants should stay.

Hire 2 is three more handmade sales later, at $9.30 after the first wage starts, so it lands at 750ms with $7.90 left. Hire 3 lands at 2.750 seconds. The Hands free bonus of $100 is already in the $102.30. Idle profit at that moment is $9.30/s, because one worker in each role sells one cup per second at $9.30.

On the README rent path the standing order is 42 cups for $252 and one star. It completes 42 seconds after it is accepted. The rental is built at 38.250 seconds, before that payout. Training then raises coffee output by 15%, and the rental adds $1.10/s, so idle profit is $11.795/s when the pizza shop opens at 1:12.750. The $300.31 left in the till is the New horizons bonus sitting on a nearly empty balance after the $650 opening cost.

Opening the pizza shop as soon as the order pays, and only then building the rental, reaches the second storefront at 0:44.750. The rental then finishes at 0:47.500. Skipping the order and the parcel reaches the shop at 1:01.750.

## Pacing curve

There is no dead zone and no income wall in this stretch. On the README rent path the gaps are 0.75 seconds to hire 2, 2.0 seconds to hire 3, 15 seconds to the lot, 20.5 seconds to finish the rental, 6.5 seconds to the order payout, and 28 seconds to the pizza shop. The player always has a next purchase inside half a minute.

The thing that compresses the opening is hands-on work after the staff are hired. The buttons still craft one unit per press, and the press still bypasses demand. Over the 20 seconds after hire 3, leaving the cart idle ends at $288.30. Pressing the three buttons once per tick ends at $1,032.30. The $744 gap is exactly four extra sales per second at $9.30. Automation is $9.30/s. Tapping is $46.50/s. A player who keeps tapping is not waiting on the idle forecast.

With one worker per role, no parcels, and no order, the later openings are Pizza Shop at 1:01.643, Auto Garage at 3:26.739, Construction at 7:21.258, Hotel at 13:26.719, Tech Studio at 23:12.856, and Space Industry at 37:35.106. Idle profit at those moments is $9.30/s, $40.548/s, $188.6505/s, $1,014.4905/s, $5,664.4905/s, and $37,237.9905/s. Each shop funds the next one faster in clock time than the price jump suggests. All seven firms, still with one worker per role, are open 37:38.606 from the start, at $234,862.9905/s.

The dominant early choices are to keep tapping, to open the pizza shop when the standing order pays, and to choose rent or supply on the first parcel. After tuning, rent wins while only the coffee cart is open, and supply wins once the pizza shop is staffed. City Hall first is a legal path and finishes the rental at 38.250 seconds, but it is 28 seconds slower to the second storefront than opening the shop first.

## Pricing forecast

At hire 3, during normal trading, the on-screen forecast is Value $6.789/s, Standard $9.30/s, and Premium $11.10296/s. Demand at that instant is 3.483333/s, 1.65/s, and 0.806667/s. Value and Standard are staff-capped at 1 sale/s. Premium is demand-capped, so its higher price does not get a full sale per second.

The harness then ran each strategy for one full rival cycle, 480 game seconds, from the hired cart with no parcel and no order. The cycle starts on the next market boundary, which is rival coupons, then clearance, quieter streets, and normal trading. Idle profit in every phase matched the forecast. The largest Standard error was well inside $0.001/s.

| Strategy | Market | Forecast demand/s | Forecast flow/s | Forecast $/s | Actual sales/s | Actual $/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Value | Rival coupons | 3.135 | 1 | 6.789 | 1 | 6.789 |
| Value | Rival clearance | 2.699583 | 1 | 6.789 | 1 | 6.789 |
| Value | Quieter streets | 3.309167 | 1 | 6.789 | 1 | 6.789 |
| Value | Normal trading | 3.483333 | 1 | 6.789 | 1 | 6.789 |
| Standard | Rival coupons | 1.466667 | 1 | 9.3 | 1 | 9.3 |
| Standard | Rival clearance | 1.2375 | 1 | 9.3 | 1 | 9.3 |
| Standard | Quieter streets | 1.558333 | 1 | 9.3 | 1 | 9.3 |
| Standard | Normal trading | 1.65 | 1 | 9.3 | 1 | 9.3 |
| Premium | Rival coupons | 0.705833 | 0.705833 | 9.71509 | 0.705833 | 9.71509 |
| Premium | Rival clearance | 0.579792 | 0.579792 | 7.980252 | 0.579792 | 7.980252 |
| Premium | Quieter streets | 0.75625 | 0.75625 | 10.409025 | 0.75625 | 10.409025 |
| Premium | Normal trading | 0.806667 | 0.806667 | 11.10296 | 0.806667 | 11.10296 |

Cycle averages for idle play are Value $6.789/s, Standard $9.30/s, and Premium $9.801832/s. Premium wins the cycle by $0.501832/s and loses the clearance phase, where $7.980252/s is below Standard. Value never wins at this staff level, because demand stays above one sale per second and the lower price is only a pay cut.

The same 480 seconds with one button pass per tick sold about four extra units per second on top of the idle flow. Actual rates were Value $33.945/s (5 sales/s), Standard $46.50/s (5 sales/s), and Premium $64.857832/s (4.712135 sales/s). Premium's active rate is the idle flow for that phase plus the four handmade sales, all at the premium price. The forecast is an accurate idle number. It is not the income of a player who is still tapping, which the screen already says in the line about hands-on sales bypassing demand.

## Supply facilities and rental income

Costs are the lot plus the building. Orchard Lane is $240 + $192 = $432 to rent, and $240 + $312 = $552 to supply. Harbor Works is $7,920 to rent and $10,120 to supply. Station Row is $117,000 to rent and $149,500 to supply. Skyline Pier is $3,240,000 to rent and $4,140,000 to supply.

| When | Parcel | Use | Cost | Income $/s | Extra $/s | Payback | 30-min net |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| Coffee cart only | Orchard Lane | Rent | $432 | 10.4 | 1.1 | 6:32.728 | $1,548.00 |
| Coffee cart only | Orchard Lane | Supply | $552 | 9.765 | 0.465 | 19:47.097 | $285.00 |
| Coffee and pizza | Orchard Lane | Rent | $432 | 41.648 | 1.1 | 6:32.728 | $1,548.00 |
| Coffee and pizza | Orchard Lane | Supply | $552 | 42.5754 | 2.0274 | 4:32.270 | $3,097.32 |
| Garage and construction | Harbor Works | Rent | $7,920 | 1033.4905 | 19 | 6:56.843 | $26,280.00 |
| Garage and construction | Harbor Works | Supply | $10,120 | 1063.187625 | 48.697125 | 3:27.816 | $77,534.83 |
| Hotel and tech | Station Row | Rent | $117,000 | 37527.9905 | 290 | 6:43.449 | $405,000.00 |
| Hotel and tech | Station Row | Supply | $149,500 | 39049.1655 | 1811.175 | 1:22.544 | $3,110,615.00 |
| Tech and space | Skyline Pier | Rent | $3,240,000 | 243162.9905 | 8300 | 6:30.362 | $11,700,000.00 |
| Tech and space | Skyline Pier | Supply | $4,140,000 | 246322.9155 | 11459.925 | 6:01.259 | $16,487,865.00 |

Rent payback still sits between 6:30.362 and 6:56.843 on every parcel, because each rent rate is a flat cash stream near the building's price divided by about 400 seconds. After tuning, the supply bonus is 5% of sale price at level 0. On the cart alone, rent pays back faster (6:32.728 versus 19:47.097) and is ahead after 30 minutes ($1,548.00 versus $285.00). Once the pizza shop is staffed, supply's extra income is $2.0274/s against rent's $1.10/s, the payback is 4:32.270, and the 30-minute net is $3,097.32 against $1,548.00.

## Applied tuning

Hire prices stay at $30, $55, and $80. The $20 first-sale bonus and the $35 first-hire bonus stay. Hire 1 is still paid by the first cup.

Value, Standard, and Premium multipliers stay. The idle forecast still matches the simulation.

`supply()` now uses `0.05 + 0.025 * level`. `node tests/balance.cjs` re-simulated that live constant on the real sale loop.

| State | Rent extra $/s | Rent payback | Rent 30-min net | Supply extra $/s | Supply payback | Supply 30-min net |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Coffee cart only | 1.1 | 6:32.728 | $1,548.00 | 0.465 | 19:47.097 | $285.00 |
| Coffee and pizza | 1.1 | 6:32.728 | $1,548.00 | 2.0274 | 4:32.270 | $3,097.32 |
| Harbor's two firms | 19 | 6:56.843 | $26,280.00 | 48.697125 | 3:27.816 | $77,534.83 |
| Station's two firms | 290 | 6:43.449 | $405,000.00 | 1811.175 | 1:22.544 | $3,110,615.00 |
| Skyline's two firms | 8300 | 6:30.362 | $11,700,000.00 | 11459.925 | 6:01.259 | $16,487,865.00 |

On the first parcel, rent is the better choice while only the coffee cart is open, and supply is the better choice once the pizza shop is staffed. Harbor's supply payback is 3:27.816. Skyline's two uses land within half a minute of each other. Station Row still favors supply, at 1:22.544 against 6:43.449. The upgrade step is 0.025, so the first upgrade cannot put back more bonus than the new base.

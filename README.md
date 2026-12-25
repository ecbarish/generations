# Generations (formerly Idle Arcade)

**Play for the fun. Automate the grind.** Live at https://ecbarish.github.io/generations/

A stable of adventure and progression browser games. Each game saves on its own in the browser,
and the hub page shows where you left off in every one.

**Design rule:** automation (managers, staff, instincts) is always earned by playing, never sold.

## Games

Little Ranch is the premier game. The homepage hero is Little Ranch, and Play now lists Little Ranch, Starfall Guild and Realmbound. Those three ids are `CURRENT` in `shared/hub.js`. The Lab, linked from the homepage, lists every other game in `window.ArcadeGames` inside `launcher/games.js`. A status word such as Beta or Test version is the first string of that game's `status` in `launcher/games.js`.

The work order at the top of [docs/QUEUE.md](docs/QUEUE.md) (Evan, 9 November 2026, written in on 10 November) is Keymaster, then Saltmarsh Shipping Office, then Night Market. Otherworld comes after those three. Lantern Bowl is shelved. Realmbound has no new work in that order. 3D work waits. Wildbond has no folder in this public repository, so it has no row here.

A row marked **In development** is still being built. The last column says what the queue asks for next. That work may be an open pull, so it is not necessarily already in this copy of the game.

| Game | Where it shows | Status | What it is |
|---|---|---|---|
| [Little Ranch](games/little-ranch/) | Homepage hero and Play now | Test version | A toy for ages 2 to 4. Feed a baby Cindercub, give it a bath, play peekaboo, and end at bedtime. No reading, and nothing to lose. |
| [Starfall Guild](play/starfall/) | Play now | Early preview | The Godot frontier town. Post jobs for adventurers, serve meals at the inn, work the forge, and grow the town. |
| [Realmbound](games/realmbound/) | Play now | Beta | A classic-MMO adventure for the Concord and the Wildclans, with five classes, including a pet-taming Hunter, plus quests, loot and addons. The card and `LEVEL_CAP` are levels 1–60, and the zones run through The Crown's Heart at levels 52–60. Ordinary combat stops awarding levels at 40 (`PLAY_CAP`) and says the level cap for this version is reached. The queue asks for no new Realmbound work. [Design](docs/realmbound-design.md). |
| [Storm Front](games/storm-front/) | The Lab | Test version | An arcade cabinet. Clear the clouds over Saltmarsh harbour before they reach the boats, and post a high score. Two players take turns on one device. |
| [Lighthouse Watch](games/lighthouse-watch/) | The Lab | Test version | An arcade cabinet. Aim the lighthouse beam and burst the sparks before they land on the boats. |
| [Brisket's Crossing](games/briskets-crossing/) | The Lab | Test version | An arcade cabinet. Lead Pell's mule Brisket across the wagon road and the log river, and light a lantern at every post. |
| [Ember Bricks](games/ember-bricks/) | The Lab | Test version | An arcade cabinet. Keep a coal in the air with a baker's peel until the kiln bricks are glowing. |
| [Diamond Manager](games/diamond-manager/) | The Lab | Test version | Take over the worst club in the league. Set the lineup, trade, sign free agents, and grow the ballpark with the gate money. |
| [Keymaster](games/keymaster/) | The Lab | Test version. In development | Five homes for sale on Alder Street, with $200,000, and a goal of three homes that each pay in their first year. The finish pass is merged. Still in development: a completeness pass for listing variety, phone balance, progression and the pace of the first session. |
| [Saltmarsh Shipping Office](games/saltmarsh-shipping/) | The Lab | Test version. In development | Row the first cargoes, then buy boats, choose routes and light the coast. This copy includes the routes, the lighthouses and a last voyage. Still in development: a polish pass for a natural ending, mid-game events, an away summary and the feel of coming back. |
| [Otherworld](games/otherworld/) | The Lab | Prototype. In development | A story of lives. In the Between you choose a world and a gift, and you carry memories into the next life. The worlds in this copy are Asterhold, Hearthmere and the Ashen Throne. The finish pass is merged. Still in development, after Keymaster, Saltmarsh Shipping Office and Night Market: buttons that stay put, the next life's goal only after you enter that life, and a larger traveller on screen. |
| [Night Market](games/night-market/) | Hidden | In development | Hidden on purpose. `launcher/games.js` has no Night Market entry, so the homepage and the Lab do not list it. Open [games/night-market/index.html](games/night-market/index.html). Six stalls stand on one lane. You work a stall yourself, then its vendor can run it. Still in development: the queue's roguelite pulls, then a hall card so a newcomer can open the stall from the site. |

Night Market is in the table above because it is in the current work order and hidden from the site. The next table is every other game kept off the homepage and the Lab. Each direct link still opens, and each game keeps its own save.

| Game | Why it is hidden | What it is |
|---|---|---|
| [Lantern Bowl](games/lantern-bowl/) | Shelved by Evan on 18 October 2026. It is on `ArcadeOffShelf`. The folder and the direct link stay, and no new Lantern Bowl work is queued. | One football game at Lamplight Field. You call the snaps for the Lanterns against Millrace. |
| [Primordial](games/primordial/) | Hidden from the hall (AR-FRONT). The folder stays, and the site does not show its card. | Grow from a single cell, draft mutations, and restart through extinctions. The unused card text says Playable. |
| [Diamond Career](games/diamond-career/) | Shelved (AR-SHELVE). Diamond Manager replaced it. The folder and the direct link stay. | A baseball player's career: at-bats, a call-up, a contract and a life past the ballpark. |
| [Starfall Guild Classic](games/starfall-guild/) | Shelved classic (AR-SHELVE). The browser edition stays as it was. | Recruit heroes, send them into the dungeon, and hire staff to run the town. New Starfall work is the Godot preview on Play now. |
| [Realmbound 3D trial](experiments/realmbound-3d/) | An experiment, outside the catalogue. 3D work is waiting, so it sits outside the current order. | A separate walkable inn at `experiments/realmbound-3d/`. It uses a follow camera and keeps no player save. |

Design plans live in [docs/](docs/): [Realmbound](docs/realmbound-design.md), [idea backlog](docs/ideas.md).

## Layout

```
index.html            homepage: the Little Ranch hero, then Play now
lab.html              the Lab, linked from the homepage
launcher/             the catalogue. launcher/games.js lists every card, and ArcadeOffShelf is the hidden set
shared/hub.js         Play now: Little Ranch, Starfall Guild, Realmbound
shared/engine.js      saves, export and import, number formatting, hub progress
games/<name>/         one folder per browser game, plain HTML and JS, no build step
play/starfall/        web build of the Godot Starfall town
guides/               field guides. The index links Realmbound, Realmbound tips and Otherworld
serve.ps1             local server at http://localhost:8765/
                      Windows: powershell -NoProfile -ExecutionPolicy Bypass -File serve.ps1
                      macOS or Linux, from this folder: python3 -m http.server 8765
```

## Run locally

From the repository folder, then open http://localhost:8765/. Use the name localhost. Several games attach their test hooks only when the host name is localhost.

Windows, beside `serve.ps1`:

```
powershell -NoProfile -ExecutionPolicy Bypass -File serve.ps1
```

macOS or Linux (Python 3 is enough, and any other static server also works):

```
python3 -m http.server 8765
```

## Picking up the work

Anyone continuing this project (any AI assistant or person): open [START-HERE.md](START-HERE.md).

## Changelog

- **Main Street • Empire Edition v0.3.3 — CITY-DEPTH-2, CITY-FESTIVAL, and CITY-LIFE (PRs #699, #692, and #696; version bumped on merge):** A worker who leaves never brings another staff event, including after save and reload. Staff moments rotate across active employees and event types, and every employee-event choice shows the exact cash, output, reputation, and staffing effect. After the first uncontested order, rival bid cards show win chance, payout, expected value, and a margin-versus-volume comparison. Contested wins and well-handled staff moments raise street reputation. Two owned businesses can supply a Street Festival together: each partner quota is tracked on its own, the joint order survives a reload, and Visit opens that partner shop. My Life lets you build a Lake Norman estate from personal business earnings, with nine estate perks and a lakeside scene that grows as those purchases appear. New saves still use `mainstreet-empire-3`.
- **Main Street • Empire Edition v0.3.2 — CITY-DEPTH-1 (PR #695; version bumped on merge):** After the first standing order, rival firms bid on later standing and rush orders. Hold Margin keeps the full payout, Undercut Margin pays 72% for a better chance to win, and Rush / Volume Guarantee asks for a larger quota on a tighter clock. Named staff bring signature-product, cross-training, poaching, burnout, and shift-lead moments, each with three choices. A built supply route can specialize for a small extra bonus when both served firms are open. Rival firms can be pressed, negotiated with, or bought out. Selling the empire offers Strategic Sale, Franchise IPO, or Family Holding Company, each with a different comeback perk. A rival bid or staff event does not replace an accepted order. New saves still use `mainstreet-empire-3`. The game stays outside the launcher.
- **Main Street • Empire Edition v0.3.1 — CITY-01 (PR #687; version bumped on merge):** You start at the coffee cart and grow seven companies. City Hall lets you visit shops, set pay, train staff, develop land, route supplies, compete for customers, buy rivals, invest, issue shares and spend personal income. Personal assets survive an empire sale. Pull request 690 gives each firm its own building through four growth tiers, keeps buttons at least 44 pixels tall, and sets the supply bonus to 5% plus 2.5% per upgrade. The game stays outside the launcher. New saves use `mainstreet-empire-3`. Previous `mainstreet-city-2` and `mainstreet-empire-v1` saves are read on first load when available.
- **Saltmarsh Shipping Office v0.3.0 — IDLE-SS1b (PR #630; version bumped on merge):** Ten schooners open the trade routes. You pick where the next contract goes: a safe run, a risky one, a captain's run, or a fast night run. The named runs are Kelp Road, Gull Rock, Tea Reach, Hollis Headland, Reed Channel, and the Night Cut. Four lighthouses stand on the coast: the Pier Lighthouse, the Headland Lighthouse, the Reed Lighthouse, and the Quay Lighthouse. Raising one leaves the other prices where they were. Lighting the first tower changes the lighthouse line from "0 lit" to "1 lit" at once. When the four are burning, you pack the last voyage. The list is eight preparations, and each price is a number of coins. When the list is packed, Set sail is the button that ends the office. The ending, the credits, and the totals stay in the office window. Then you can open a new harbour and ask one captain to come across. Signing a route no longer shoves the spare sail, so Sign and Sail stay put. The dim screen behind a desk choice no longer eats taps, and Sign and Sail above the choice can be pressed. When the bell and coal choice arrives, the goal says "Pick bell or coal on the desk." The Lab card opens the office and keeps its harbour cover. The Lab stays in the catalogue order it already had. The save stays version 1 (`saltmarsh-shipping-save-v1`).
- **Keymaster v0.1.1 — KM-FINISH (PR #634; version bumped on merge):** Before you spend any cash, the worksheet says whether the home in front of you would count toward owning three homes that each pay you in their first year. The sellers answer the same way on a desk and on a phone, and a higher offer is never a worse answer than a lower one. At or above the price they will take, they say yes. From their floor up to that price, they counter at the price they will take. Below the floor, they refuse. On the homes that can pay, that price sits above 92.5% of asking: $232,000 on 14 Alder, $247,000 on 22 Alder, and $146,000 on 31 Alder. A careful bid at that price can still win the street. Walking Alder Street again deals the five homes in a new order, and every save records that order. A save with no home order is refused, so an older file is left untouched and the screen starts fresh. When the cash will not cover the offer, Make this offer stays shut and the line under it says "Not enough cash for this offer." That line does not push the buttons. Make this offer and Pass stay on screen, and the Arcade link stays a full tap target. The cost and the rent of each work plan stay visible. When they counter, Take and Walk away sit with their words. A buy that would make three paying homes impossible does not read as a great buy. The win lists the homes, the offers, and the cash left, once, with Walk Alder Street again. One home still needed says "1 home that pays." The save key stays `keymaster-save-v1`, and the save stays version 1.
- **Otherworld v0.4.2 — OW-FINISH (PR #632; version bumped on merge):** A newcomer still has one goal for the life, and that goal moves on once Hesta has the name. Skip finishes the rest of a speech in one tap, and holding Go on walks through the lines, so a later life is not a string of double taps. Go on stays in the same place from one line to the next. Opening a set of choices does not leave the last choice under the cursor. The crystal window and Memories open only when they are tapped. On a short phone the goal takes less of the screen, so the first world and the first gift can be tapped without scrolling, and Put this away stays on screen. On a short wide screen the dialogue stays wide until the crystal or Memories is open, and the last choice stays tappable. The place name sits on a dark ground so it can be read against a bright sky. The traveller in the hay cart and at the guild counter is now a person at the same 16 by 24 size as the other people, with a one-pixel outline and light from the upper left. The hair and skin are the ones the player chose. The figure is drawn at that size, not stretched from a larger drawing. The save shape is unchanged. No save is migrated. The save key stays `otherworld-save-v1`.
- **Diamond Manager v0.8.5 — DM-FOLLOWUP (PR #639; version bumped on merge):** A signed standout bats where their overall belongs. The welcome shows after a wiped save. On a landscape phone, Play ball and Sim this game are at least 44 pixels tall. A tap on Sign hits the button. The save key stays `diamond-manager-save-v1`. No old save is migrated.
- **Diamond Manager v0.8.4 — DM-FINISH (PR #635; version bumped on merge):** A better signing takes the weakest spot in the batting order, and a weaker one stays on the bench. A new player no longer shares a full name with someone already in the league. The ceiling the scouts show no longer sits under the overall a player already has. A simulated game pulls a starter once they pass the pitch limit, even when the next arm is on short rest. A home run line no longer ends with both an exclamation mark and a period. The scoreboard says "1 win" and "1 loss". A strikeout names the pitcher in full. Hot and Cold take five straight qualifying games, and a shorter run only shows as warming or cooling. Sim 5 games plays the next five and stops when the final begins. Iona's welcome states the goal, finish in the top two and reach the final, and that goal stays on the scoreboard through season one. On a short screen, including a phone held sideways, Let's play ball and Back to the field stay on the glass. The roster order arrows are at least 44 pixels wide and 44 pixels tall. The roster tabs and the other roster buttons stay at least 44 pixels tall, and the scoreboard record stays on one line on a narrow phone. The save key stays `diamond-manager-save-v1`. No old save is migrated.
- **Saltmarsh Shipping Office v0.1.1 — IDLE-SS1 (PR #619; version bumped on merge):** The office is open. You row three cargoes yourself, and the big button then stays "Row the skiff", even after Capt. Wren takes the pier. A skiff trip pays about three seconds of what the office is earning. You buy a Rowboat, a Sloop, a Schooner and a Bark. At ten sloops the desk offers lighter sloop hulls or another shed, and taking one locks the other. At ten schooners the same kind of choice returns for the deeper holds. Twelve barks lengthen the quay and put house flags up. Sixteen barks light the bar lamp. Flags go up again at 25 barks, the dock lengthens at 50, and a crane stands at 100. The harbour stays the tall size from the first screen, so the fleet chart does not push the page down. On a short window the boats sit on the water, and Row stays above the goal bar. When the shed yard is full, that button says "The sheds are full." Capt. Wren lands 179 coins a haul, Capt. Bramble 710, Capt. Hollis 9.00K and Capt. Pell 54.0K. A page left open, including a hidden tab, keeps the full rate. Closing the page pays half, and only what the sheds can hold. Both leave a harbour log, and a captain line gives the stretch total. When Max cannot buy even one boat, the card reads "Max · one costs N coins". The save stays version 1 (`saltmarsh-shipping-save-v1`). Nothing has shipped before this, so there is no older save to carry forward. The office is not in the hall yet.
- **Starfall Guild Classic v1.0.2 — SG-TAP (PR #529; version bumped on merge):** The Arcade home link and the tab buttons are at least 44 pixels tall. The buy-mode buttons, including Max, are at least 44 pixels wide and 44 pixels tall. Call new faces is at least 44 pixels tall. The recovery buttons stay as they were. The save key stays `starfall-guild-save-v1`, and an old save still loads.
- **Godot Starfall (2026-10-28, SF-PLAY, PR #525):** Hob's building cards wrap cleanly. Notices wait while a panel is open. The evening report shows stew-pot helpings. Brewing again during a batch is refused, and the status shows (brewing). Godot Starfall has no version number, so this is a changelog line only. Starfall Guild Classic stays at v1.0.1, because that label lives in game code and this merge did not change that game. The save stays version 1. The web preview was not rebuilt.
- **Night Market Stalls v0.1.10 — NM-PACING (PR #617; version bumped on merge):** The first ten minutes still reach the same stalls. After that, the evening stays a run of choices, and Old Wen's last chapter lands near the end of the hour. On the approved prices the lane lights near minute 18, and the tenth Story Mat lands near minute 48. At 25 the lane goes from 49,040 to 99,100 coins a second. At 50 it goes from 266,610 to 517,517. The Story Mat starts at 2,200,000 coins. The first mat pays for itself in about 7 minutes, and the tenth takes about 83 minutes. Nothing new arrives after the finale. Max still stops when a buy would take more than seven and a half minutes to pay for itself. When you can afford a copy and Max still refuses it, the button says "Long payback: use 1, 10 or Next". It stays disabled, in muted ink at full strength, with a dashed edge, and the sentence fits from a 320px-wide phone up. When Next cannot afford the whole jump, it quotes the copies you can afford. When it cannot afford even one, it shows the price of the next single step and names the coins the same way Buy does. If the best stall is still out of reach, its row keeps the Best tag and adds "save up", so the stretch from about minute 9 to 17 still has a named target. That note does not change what the buyer purchases. Buying the tenth Story Mat scrolls the lane into view, smoothly, or instantly when motion is reduced, and then the ending card takes focus. The green goal keeps the next target, including "The whole lane is lit." The amber lane counter stays blank when it would repeat that sentence, so the line appears once. Chapters 5 to 9 each keep their chapter line, and each one lights one more overhead lantern with the halo the lane already uses. From the eleventh mat on, the row says "Old Wen tells it again." The tortoise is the one already approved. Past 50 the lane counter names the next doubling, 100 then 150 and so on, without another lane multiplier, whenever the green goal is talking about something else. While you hold a pour, the coins-a-second line adds the top-up, including the coin pin that replaces it on a desktop once you have scrolled. The Ask button keeps its place before it can be pressed, so the pour does not shrink when "Ask Mei" or "Ask Bo" appears. Stall titles stay on one line. "Mooncake Table · 100" no longer wraps at 320 px, and "Dumpling Cart" and "Lantern Stand" stay on one line at 1,400 owned. The Best tag still sits beside the title, with a small gap. The save format changed, and there is no migration. A save from before this round is not carried forward. The page still writes `night-market-save-v1` with the same coins, stalls, and buy mode, and this round does not convert an older file.
- **Night Market Stalls v0.1.9 — NM-FUN-PASS (PR #616; version bumped on merge):** A phone has one Back to the arcade link, in the header, so Download my save and Load a save file stay on the page. The save summary and Automatic backups open with a disclosure arrow, and the note, the timestamp and Restore are at least 16px. From minute 8 to 25 the best stall pays for itself in under five minutes. The first Incense Tray costs 52.4K and earns 540 coins a second, so it pays for itself in about a minute and a half, and it opens once twelve mooncake tables are wrapping. Best is a small tag on the stall, and the price on the buy button stays whole. The first time a payback appears, one line says that a lower time is a better buy. On a phone the goal sits under the lane, and its pin appears on one line as soon as that goal leaves the screen. The save stays version 1.
- **Little Ranch v0.19.3 — LR-WORLD-1 (PR #618; version bumped on merge):** The ranch opens into four places a toddler can look between: the Kitchen Garden, the Meadow, the Toy Yard and the Barn Yard. Wooden arrows move one place at a time, and both arrow discs sit at least 16 pixels in from the edge. A day counts each toy once, so repeat taps on the same toy do not bring bedtime closer, and the visit still lasts about six minutes. Back from another place returns to the Meadow. On a sideways phone the flowers are spread apart so a tap hits the flower that was touched. The pup, Pebblit and the hat basket stay clear of the toys. The only stored choice is still sound on or off, and a stored sound choice still loads.
- **Lab cards — WEB-THUMBS (PR #621; no game version bump):** Six cards on the Lab page now show a moment of play. Storm Front shows a wave of storm clouds under fire, score 30. Lighthouse Watch shows the beam raised into the night, with sparks falling. Brisket's Crossing shows Brisket halfway across the cart road, score 40. Ember Bricks shows the coal in flight toward the kiln bricks. Diamond Manager shows a match in progress, with Top 1, the fielders and the box score. Otherworld shows Hesta at the guild desk, with the Status window showing your gift. Lantern Bowl is shelved, and the Keymaster and Little Ranch cards already showed real play. No game version changes, and no save changes.
- **Little Ranch v0.19.2 — toy pack polish (PR #613; version bumped on merge):** Block Tower and Barn Band now sit in the ranch the way the other toys do. The picture-sign posts run down into the grass behind the fence, and the cloud stays in the sky. In Block Tower, a tap adds a block until the top of the stack stays on the screen, and a further tap wiggles the tower and shows a spark and a note. In Barn Band, the players stand on a wooden stage, and once each one has had a turn the quiet glow sits on the music stand. The cookie cutter stamps the dough in the colour that was mixed, painting the shed baby's head colours the head while both eyes stay dark, and a bedtime step left alone finishes itself after about nine seconds. The save format is unchanged.
- **Night Market Stalls v0.1.8 — NM-LAUNCH-POLISH (PR #614; version bumped on merge):** On phone layouts, the stall count line under the pour bar is 16px. A wider window still uses 0.92rem. Switching to reduced motion mid-session clears a passer-by from the lane instead of leaving that person frozen mid-step. Game Art Director approved the shots in comment 6349925816. The save stays version 1.
- **Little Ranch v0.19.1 — tablet crispness (PR #611; version bumped on merge):** On a high-pixel-density tablet, the art now renders at exactly 2 CSS pixels per art pixel, so the pixel blocks look crisper and smaller. Phones and desktops are unchanged. The save format is unchanged.
- **Little Ranch v0.19.0 — Block Tower and Barn Band (PR #604; version bumped on merge):** The pack sign opens a toy pack chooser with Block Tower and Barn Band. Bedtime works from each new room. The save format is unchanged.
- **Night Market Stalls v0.1.7 — NM-G3 (PR #499; version bumped on merge):** The Back and footer links are now 1rem and stay on one line. The header reflows when the text is larger, as Generations Director approved. Game Art Director approved the change at 9548a7bb. The save stays version 1.
- **Lantern Bowl v0.1.8 — crowd bed loop (PRs #489 and #494; version bumped once for both):** When the crowd bed plays, it holds its peak until it is stopped, then fades out over 0.25 seconds. The live play page may still not wire these cues; the listening page is what exercises the loop. Season standings and playoff pairings are in `standings.js`, and the live game does not load that module yet. LB-SEASON stays open. The save stays version 2.
- **Godot Wildbond (2026-10-15, PR #458):** Clicks now land on the title buttons, Sign the register, Choose, Fight, and Catch, and each click activates the button once. A release that never had a press is still ignored, and touch still chooses Fight and Catch. Holding a direction now keeps up with a tap, stays continuous, and stops within one tile when the key is released. Choose is the highlighted button on the starter card, on desktop and in the upright phone frame. A creature with no painted sheet stands at battle size and keeps that size while it idles. Bogsnap and Glimmerwing keep the painted fronts from #462. Turn-order names on the landscape battle show in full. Walking height follows the locked curve. Each click, tap, or key press advances exactly one battle line. The press that closes Maren's conversation does not start it again. The menu opens on the same frame, and presses buffered during a door or a menu transition are dropped. After her barn dialogue, the speech box sits clear of the objective banner and the status bar, and the objective tracker moves off the stall signs. The catch timing bar crosses in well under a second, and a throw shows "In the green!" or "Missed the green". The guided first catch still fills the whole bar. The web pack in that merge includes these fixes. Godot Wildbond has no version number, so this is a changelog line only, matching the earlier Godot Wildbond merges. Browser Wildbond stays at v1.8.1, because that label lives in game code.
- **Night Market Stalls v0.1.6 — NM-PHONE (PR #456; version bumped on merge):** On phones, Night Market keeps its Back control and first stall within reach. Every touch target is at least 44px at all seven tested sizes. Contrast is at least 5.16:1. The Pour button now sits above the fold on sideways phones. The save stays version 1.
- **Little Ranch v0.18.2 — LR-TOY-POLISH (PR #460; no version bump):** The snack shows in the kitchen bowl, and the bowl gives a small bounce. A tap on the top of a painted sign opens that place. The extra click after a ball tap is ignored, so the ball rolls once. The page uses the arcade picture as its icon, so the browser no longer asks for a missing favicon. Little Ranch stays at v0.18.2.
- **Lantern Bowl v0.1.7 — game flow (PR #444; version bumped on merge):** Before each Millrace drive you pick Blitz, Balanced, or Prevent, and the drive plays on the field as a short highlight. A slower clock keeps a two-minute quarter and leaves room for a full game. On fourth down the call offers a punt, and a field goal when the goal is within 38 yards. A short completion no longer gains one fixed number of yards, and a typical carry lands nearer 3 yards. A miss says why: Overthrown, Underthrown, Wide left, Wide right, Broken up, or Picked. While you drag, the receiver nearest the aim point is highlighted, and Inside and Outside are labelled as runs. On a phone, a full throw takes a long drag, and the camera keeps the quarterback clear of the left edge. After the whistle one result line sits on the bottom edge, and the hint stays above the grass so the top receiver and the yard numbers stay visible. The version label stays whole at 360 pixels wide, and Settings stays on the screen at 390 pixels wide. A phone held upright still shows Turn your phone sideways and the game waits. The save stays version 2.
- **Godot Starfall (2026-10-15, ART-SF-8a, PR #426):** The mud road ruts now join into continuous tracks. The dark line of each wheel rut runs unbroken from edge to edge, and the lighter lip still wears away inside the tile. Saves are unchanged. Source only; the web preview is not rebuilt here. Godot Starfall has no version number, so this is a changelog line only, in the same style as ART-SF-8. Starfall Guild Classic stays at v1.0.1, because that label lives in game code. [Before/after](docs/playtests/art-sf-8a/before-after.png)
- **Night Market Stalls v0.1.5 — NM-FIX-6 (PR #461; version bumped on merge):** Choosing Load a save file with another game's save is refused straight away. The box says that file isn't a save for this game, and it does not ask to replace the save. A real Night Market save still asks first. The save stays version 1. The check is in the shared save box, so other games with Your save refuse a wrong file the same way. Their version labels were not changed, because they live in game code.
- **Godot Wildbond (2026-10-15, WB-PHONE, PR #431):** Wildbond now plays upright on phones, with a d-pad, A, B and Menu under the picture. The web pack in that merge includes this layout. Godot Wildbond has no version number, so this is a changelog line only, matching the earlier Godot Wildbond merges. Browser Wildbond stays at v1.8.1, because that label lives in game code.
- **Night Market Stalls v0.1.4 — visuals (PR #438; version bumped on merge):** A picture of the lane now sits under the header, with the six stalls in order. An open stall shows a striped awning, a counter and its own wares, and a shuttered stall stays dark. Each sale pops a coin up from that stall. Lanterns flicker along the top of the lane and on the awnings. The tea stall, the dumpling cart and the mooncake table steam, and the incense tray smokes, once that stall is open and has been served or hired. Buying or hiring outlines that stall for a moment, and reaching 25, 50 or 100 plays a brighter flash. The awning's light stripe changes colour at those same counts. Once a stall is staffed, people stroll along the lane. When reduced motion is on, the lane holds still, and a sale or a flash shows as one still picture. The save stays version 1.
- **Little Ranch v0.18.2 — LR-POLISH (PR #449; no version bump):** The coloured dots on the Dough Table tint the dough, and feeding the fox gets an answer at once. Bedtime cues are bigger and last longer, dusk takes longer to fade, and leaving the Paint Shed early sends her home with a puff of the colours so far. The idle sign wiggle is gentler, with one small wiggle every 9 seconds and none when reduced motion is on, and the selected-pot ring is slimmer, as the Game Art Director asked. Little Ranch stays at v0.18.2.
- **Night Market Stalls v0.1.3 — NM-RETUNE (PR #445; version bumped on merge):** The first million now takes a longer evening, about 48 to 66 minutes of active play. Later stalls cost more and earn less. The dumpling cart earns 0.5/s like the tea stall. Old saves keep their coins and stalls.
- **Lantern Bowl v0.1.6 — play screen and slingshot passing (PR #432; version bumped on merge):** The field has new play art and a playbook. Slingshot passing lets you pull back to throw. A landing circle stays on screen on deep throws. An overthrown pass says "Overthrown: too much power". On phones, a turn-sideways prompt in portrait pauses the game. The save stays version 2.
- **Night Market Stalls v0.1.2 — playtest fixes (PR #434; version bumped on merge):** Holding the pour button keeps pouring, about eight cups a second. A cups bar and counter show how close the stall is to its vendor. The pour button stays after you hire. The save box is styled, and its backup list refreshes each time it opens. Payback times show whole seconds. The save stays version 1.
- **Little Ranch v0.18.2 — LRL-1 (PR #417; version bumped on merge):** The visit ends at bedtime from any of the five rooms once 6 minutes or 12 activities are reached. A toy you are in the middle of gets at most 6 more seconds, and an unfinished toy earns no reward.
- **Little Ranch v0.18.1 — LR-LAYOUT-1 (PR #424; version bumped on merge):** Cookies hop clear of the cutter. The sponge, ball and flowers no longer overlap on phones.
- **Shared engine (2026-10-14, WBL-11 and WBL-12, PR #415):** an old-save upgrade step that returns nothing now holds the save untouched, and Erase does nothing to a held save. No game version bump.
- **Night Market Stalls v0.1.1 — NM-FIX-1 (PR #421; version bumped on merge):** each stall says how long the next one pays for itself. Welcome back and the cash box say stalls earn 50% while you are away, and only four hours count.
- **Little Ranch v0.18.0 — LR18 (PR #400; version bumped on merge):** the Dough Table. A dough picture-sign opens a table with one lump of dough in the baby's colour. Tap squishes it flat, a forgiving rub rolls it back into a ball, and the blue cutter stamps out a little dough baby that hops away. Three babies, a cheer, then home as one happy thing. No words, nothing to fail, no timers, and nothing saved.
- **Night Market Stalls v0.1.0 — IDLE-NM1 (PR #403):** six stalls you work yourself before a vendor runs them, then buy in bulk, with a capped welcome back. Not on the hall yet.
- **Godot Wildbond (2026-10-14, WB-FUNNEL1, PR #380):** a tap advances opening dialogue, and the opening records time to the first partner, first battle and first catch. Source only; the web preview is not rebuilt here.
- **Lantern Bowl v0.1.5 — 371-5a (PR #383; version bumped on merge):** a side-on field with eleven a side, and carries with a real spread.
- **Little Ranch v0.17.0 — LR17 (PR #381; version bumped on merge):** the Busy Barn Door. A doorbell, a light switch, a latch, a slide bolt and a crank; once all five are played with, in any order, the door opens and the baby peeks out.
- **Arcade v1.8.0 — HUB-REDESIGN (PR #401):** a game-first hub. A full-bleed Wildbond hero with one Play button, a Play now row (Wildbond, Starfall Guild, Realmbound), a new Lab page for test versions and prototypes, per-game pages with controls, what's new, screenshots and share tags, and the utilities moved to the footer. The canvas hall is retired; old hub anchors redirect. Classic editions stay reachable only by direct URL.
- **Arcade v1.7.2 — #396 (PR #396; version bumped on merge):** a Play Wildbond header button, share and meta tags, a Start here section plus a collapsed More section, and Classic editions hidden.
- **Godot Wildbond (2026-10-14, WB-C4, PR #372):** Larkhaven gets a barn garden, door stones, straw in the pen and grass variety, and the Thornwood ponds get a muddy, reedy bank. Source only; the web preview is not rebuilt here.
- **Godot Wildbond (2026-10-14, WB-C3b, PR #382):** the register shows only the tap hint on phones, and the partner-card note no longer touches the stat bars. Source only; the web preview is not rebuilt here.
- **Keymaster v0.1.0 — KM0 (PR #379; version bumped on merge):** Keymaster KM0 prototype added.
- **Otherworld v0.4.1 — OW-N1 (PR #378; version bumped on merge):** a Memories carried ledger, at least two open choices at every beat, and a hall blurb that calls it a story life sim.
- **Lantern Bowl v0.1.4 — #359 (PR #369; version bumped on merge):** running matters, and Millrace's drives play on the field.
- **Godot Wildbond (2026-10-14, WB5.6, PR #368):** the catalogue reaches 189 species, and evolved forms are at half. Source only; the web preview is not rebuilt here.
- **Godot Wildbond (2026-10-14, WB-C3, PR #361):** on a phone held sideways, the preview walks, talks, battles and opens the bag by touch. Source only; the web preview is not rebuilt here.
- **Godot Wildbond (2026-10-14, EVO-1, PR #366, follow-up #370):** starters are three-stage lines (middle at 16, final at 36). Old saves convert, and battle sprites clear the HP panel. Source only; the web preview is not rebuilt here.

- **Lantern Bowl v0.1.1:** playtest fixes. The throw shows its aim, juke and dive change the play, careless games lose, and the clock, downs and narrow screen behave. [Play](games/lantern-bowl/)
- **Lantern Bowl v0.1.0:** the first playable game at Lamplight Field. Two-minute quarters against Millrace. Drag to throw, swipe to juke, tap to dive, Turbo spends your wind. Saves after every play through the shared engine. [Play](games/lantern-bowl/)

- **Realmbound v1.9.2 — ONBOARD-KIT1 (#294):** shared newcomer guidance in the existing Road note, with current-goal, keyboard/touch and optional orientation advice. Existing hints, story, saves and returning-player behavior retained; short-landscape dialogue clearance fixed. Version bookkeeping and exact public verification are tracked in #301.

- **Diamond Manager v0.8.3 — DM-N1b (PR #269; version bumped on merge):** Training Rooms now show named roster/farm players' winter ceiling outlook, respecting scout uncertainty and existing age/cap rules (DM-N1b; no balance changes).
- **Starfall Guild Classic v1.0.1 — SG-N1 (PR #264; version bumped on merge):** recovery offers existing training/retreat actions inside the scene; the Ledger counts time spent choosing a region without granting idle rewards (SG-N1).

- **Diamond Manager v0.8.2 — DM-N1a (PR #261; version bumped on merge):** post-game Front office shortcut/button, safe result settlement and position-aware bench starts with named replacements.

- **Realmbound v1.9.1 — RB-N1 (PR #253; version bumped on merge):** Uncollected loot waits, pending field drops survive saving and full satchels, resource failures answer visibly, and dialogue names its reveal/continue action.

- Godot Starfall (2026-10-12): mastery at the inn counter. Serve meals yourself and you rise from Kitchen Hand (serve from beside the counter) to Cook (choose hearty stew or a healing broth on the slate) to Head Cook (the big pot serves two at once). Bryn still serves a plain meal, so your own hand stays best. 272 checks pass.
- **Diamond Career v0.4.2 — DC-N (PR #247; version bumped on merge):** Play from the wall calendar, learn the swing with a wider opening window, read complete conversations, and return to Play after preparation.
- **Generations hall — AR2.15 (PR #249):** Diamond Career has its own sports card; each sports card shows its own save and opens or resets the correct game.

- Generations name sweep (2026-10-12): the homepage sign and the hall's neon say Generations, with the tagline "Play for the fun. Automate the grind."; promo pages, the trailer card and contributor docs use the new name and repository.
- Brisket's Crossing v0.1.3 (2026-10-12, AC3.3; version bumped on merge): visible death causes, labelled urgent timer, clear lives/session counts, and completed-run progress even when initials are skipped (PR #244).

- Brisket's Crossing v0.1.2 (2026-10-12, AC3.2): wider early wagon gaps and logs, slower opening traffic and more delivery time; the first hop starts in clear road. Original challenge returns from run 4. Existing score records and controls stay compatible. [Phone before/after and checks](docs/playtests/brisket-ac3-2/README.md).
- Godot Wildbond (2026-10-12, WD4b): Saltmarsh is now three connected places. A coast road runs from Thornwood's gate to the original settlement, and Moon Pool opens for a Tide partner, where Foamglint is easier to find. Pre-expansion Saltmarsh saves keep their map and coordinate. Not merged.
- Godot Starfall (2026-10-12, SF2.9): darkness, step 1. Late on an evening when a wall lantern is still dark, sometimes (about 1 in 3) a small creek slime is seen slipping in through that section and making for the nearest building. Each lantern guards its own section, and there's at most one slime in the whole town a night. It leaves a mess on the step with tracks back to the wall, and that place takes 2 coins less a sale until you clean it up with one E press (or Odo does it by day); it dries up by itself after a day. No fighting, nothing permanent; lighting the walls or hiring Odo keeps them out. Old saves load with no mess. 264 checks pass. Source only; the web preview isn't rebuilt by this PR.
- 2026-10-12, Starfall mobile aspect-fit ([source #221](https://github.com/ecbarish/generations/pull/221), [preview #222](https://github.com/ecbarish/generations/pull/222)): phones use fractional aspect-fit while desktop retains integer pixel scaling; unchanged camera, controls and saves. [Rendered review](docs/screenshots/starfall-mobile-fit/README.md) and [exact-build release record](docs/research/starfall-preview-mobile-fit.md).

- Realmbound v1.9.0 (2026-10-12, RB1.11): encounters wait for your order, Focus pauses rather than taking over, Auto is earned on out-levelled roads, and time away grants rested XP only (PR #218; version bumped on merge).

- Realmbound v1.8.1 (2026-10-11): first-session fixes: Focus keeps town visits manual, Map explains blocked travel and the carried Journal shows ready requests (RB-PLAY1, PR #214; version bumped on merge).

- Godot Starfall (2026-10-13, SF2.13): trust per adventurer. Each meal, pour, piece forged, bout or story talk you do by hand for someone earns a mark of trust (up to ten); helpers' work earns none. Stand near them and the marks show over their head; at six they become a star, and they'll take a job a step harder for you. Their second and third story beats also wait for trust (2 and 4). Older saves start with two marks per story talk already had. [Before/after](docs/playtests/sf2.13/before-after.png)
- Godot Starfall (2026-10-13, ART-SF-8): the square and road look lived-in: wheel ruts, puddles, scuffed earth and grass tufts; a bench by the well, a hitching rail and trough by the inn, the inn's barrel and crate, barrels by the tavern and firewood by the smithy; the apothecary, healer and tavern doors step down to the ground. Nothing blocks a road or station; saves unchanged. [Before/after](docs/playtests/art-sf-8/before-after.png)
- Godot Starfall (2026-10-11, SF2.10): Starfall says what to do next. After the opening a goal line under the status bar names the nearest thing within reach (pin a request, serve meals until Bryn offers, the next rank, an empty plot, someone waiting for a word, a member's story, the next helper to earn) and counts down as you play; G or a tap on it lists the next three. The keys are shown the first time you need them and go once used. Old saves skip the key hints. 230 checks pass; web preview rebuilt.
- Diamond Manager v0.6.0 (2026-10-11): coach hiring: optional hitting/pitching staff, one-season salaries and visible winter development gains (DM3, PR #196; version bumped on merge).
- Godot Starfall preview (2026-10-11, SF-PREVIEW-200): rebuilt from merged `0af5b92` so new towns open with the complete Guild Hall roof/banner and inn roof. Exact pack passes real-browser movement and fresh/legacy saved-town reload checks; engine and save format unchanged. [Release evidence](docs/research/starfall-preview-opening.md).

- Diamond Manager v0.6.0 (2026-10-11): coach hiring: optional hitting/pitching staff, one-season salaries and visible winter development gains (DM3, PR #196; version bumped on merge).
- Diamond Manager v0.7.0 (2026-10-11): player morale: named playing-time and contract concerns through Iona, reversible choices and visible salary expectations (DM4, PR #207; version bumped on merge).
- Diamond Manager v0.7.1 (2026-10-11): six-season balance: ordinary recruits and standouts track the league; winter visitors renew, while earned development and bargain access remain (DM-B2, PR #208; version bumped on merge).
- Diamond Manager v0.8.1 (2026-10-12): outs you can see at every speed (Evan: "not a single ground out, and the infielders never moved"). At Fast and Very fast a ball in play used to flash by before the fielder reached it, so only strikeouts and walks showed. Each ball in play now keeps a watchable pace at every speed, and the OUT or HIT sign stays up until the next batter. The infield reacts: a nearby infielder breaks for a ground ball, the first baseman runs to the bag for the throw, and the batter runs it out down the line. The simulation itself was already right (in 20 games about 30% of outs were strikeouts and 70% were ground, fly, line and pop outs); no numbers changed.
- Diamond Manager v0.8.0 (2026-10-11): season ledger, actual-stat league awards, club records and a dated Trophy Case in the Clubhouse (DM7, PR #209; version bumped on merge).

- 2026-10-11: Diamond Manager six-season balance: ordinary recruits and standouts track the league; winter visitors renew, while earned development and bargain access remain (DM-B2, PR #208; version unchanged pending review).

- 2026-10-11: Diamond Manager player morale: named playing-time and contract concerns through Iona, reversible choices and visible salary expectations (DM4, PR #207; version unchanged pending review).

- 2026-10-11: Diamond Manager coach hiring: optional hitting/pitching staff, one-season salaries and visible winter development gains (DM3, PR #196; version unchanged pending review).
- Godot Starfall (2026-10-11, SF2.6c): new towns open beside the Guild Hall with both full roofs and the banner in view. Removed three unused pack tiles; music and sounds remain. Existing towns keep their saved position and progress. [Before/after and checks](docs/screenshots/starfall-opening-view/README.md). Source change only; the web preview is not rebuilt by this PR.

- Arcade v1.7.1 (2026-10-13, AR-SHELVE-2): the launcher checks match the new hall (no Classic section or links, Wildbond first, Little Ranch alone in For little ones, shelved and hidden games off the shelf and out of the walking hall, their old links still open; 246 checks); the unused Classic styles are gone from the hall.
- Arcade v1.7.0 (2026-10-13, AR-SHELVE + AR-FRONT): Classic Wildbond, Classic Starfall Guild and Diamond Career are off the hall, Come Play, the guides index, the promo pages, the app shortcuts and this README (Evan); their code, folders and save keys stay, so old saves and direct links still work. Primordial is hidden from the hall. Wildbond leads as the headline, Little Ranch has its own "For little ones" section, the small games are "Arcade cabinets", and the Lighthouse Watch and Otherworld blurbs say what they are (arcade action; a story life sim) (AR2.16).
- Arcade v1.6.0 (2026-10-11, AR2.14): Classic versus the new version made obvious. Wildbond Classic and Starfall Guild Classic sit together in a last "Classic editions" section with a tan Classic ribbon and a link to their new version; the new versions carry a green "New version" ribbon. The guides page says which edition each guide covers and when it was last checked; the Diamond Career guide moves to "Older guides". The site and guides now refresh at milestones (docs/SITE-AND-GUIDES.md). The hall's cabinets keep one readable size in a row that scrolls as you walk, grouped like the sections with the Classics last; phones skip the hall and go straight to the section buttons and cards.
- Wildbond (2026-10-11, WB-DOOR-TAP): clicking or tapping Larkhaven's inn, shop and both homes now queues entry just like the barn. The full-size phone directional pad is moved between the lower doorways so it no longer covers Nora's entrance. Door collisions, walking distance, keyboard controls, phone preferences and saves are unchanged; source fix only, web preview not re-exported.

- Wildbond (2026-10-11, keys in the world, WB-KEYS): the first times each control matters, its key appears in the world: arrow keys over your head until you have walked a little, the Talk key with its word beside you when someone or something is there to use, and the field book's key beside the bag until you have opened it. A gamepad shows its buttons; a phone already shows its pad and Talk button. They step aside once you know them.
- Wildbond (2026-10-11, keys in the game): the opening's notes now name the controls for whatever you're playing on (keys, a gamepad or a phone): how to walk, talk and open your field book (Playtester's note).
- Wildbond (2026-10-11, the reveal): after the wild bond, three old pages turn up one after another beside Orri, Ceryn and Sivet. Once you've read all three and won the league, Toren and Isolde wait by Hollowecho's cave with copies, and the valley's deepest secret is told. Depth comes back to the world: shadows fall long from then on, and each Warden has something new to say.
- Starfall web preview (2026-10-11, guest): `play/starfall/` rebuilt from main `76f73aa`, so the preview includes SF2.8's lantern round and sparring.
- Starfall web preview (2026-10-11, guest): `play/starfall/` rebuilt from main `fa44b3a`, so the preview has SF2.18 (no mandatory chores) and SF2.20.
- Godot Starfall (2026-10-11, SF2.20, guest): Tamsin, the barkeep, also asks for the tap after three evenings you kept it yourself (poured at least one drink by hand), not only after six drinks, so a quiet tavern still gets its barkeep.
- Godot Starfall (2026-10-11, SF2.18, guest): no mandatory chores. If nobody's at the counter, adventurers help themselves from the stew pot (fed, but a hand-served meal is worth more and lifts their spirits). At dusk you light a wall lantern just by walking near it, so the round is a short loop. A bout or a drill past full spirits becomes practice. Adventurers can read the board from anywhere along its front, so standing there doesn't stop them.
- Godot Starfall (2026-10-11, SF2.8 / H5 part 2, guest): two new things to do by hand, each with its own hire later. **The gate watch:** at dusk, walk the walls and light the four lanterns. A lit night leaves lamp money from the carters and your adventurers sleep easy; after three rounds Odo, a night watchman, asks to walk it for five coins a day. **The training yard:** spar with an adventurer at home to raise their nerve (stop the swing in the gold for a clean bout), once each a day; after five bouts Ilse, a drillmaster, offers to drill one adventurer every morning for six coins. Doing it yourself is always worth more than the hire.
- Starfall web preview (2026-10-11, guest): `play/starfall/` rebuilt from main `9c48e64`, so the preview includes the stretch outside the west gate (SF2.7).
- Godot Starfall (2026-10-11, SF2.7 / H5 part 1, guest): you can walk out of the west gate now. Outside is a short stretch of frontier: the trail crosses the miller's creek to the woodcutters' path (strung with webs), a branch runs up to the North Road, another down to Tull's broken fence and dug-up turnips, and waymarkers say what's been seen. Adventurers out on those jobs can be seen at work there. Walk back in the same way. No fighting; the guild's work is still in town.
- Wildbond (2026-10-11, the wild bond): the legend the game is named after can now happen. Later in the journey (from the fourth badge), when your last creature is badly hurt, trusts you completely and faces a harder foe (a Warden, the league, the Spire, or anyone clearly stronger), it looks back at you and one new choice appears: "Stand with it". You fight as one for a short while, then you are both spent. Nothing explains it beforehand; it is named only after the first time.
- Diamond Manager v0.5.1 (2026-10-11): pitcher rest follows big-league habits (Evan: "50 pitches is half a standard MLB expectation"). Starters still throw 90 to 120 pitches, then take four days off and start every fifth day; a reliever who threw 45 pitches rests two days, 25 pitches one day, and a short outing can pitch again tomorrow. The roster says so in full words. 53 checks.
- Diamond Manager v0.5.0 (2026-10-11, DM-G): the ballgame itself, after Evan found it too basic ("I'd love to see more of the game rather than a description"). Games now play pitch by pitch on the field: nine fielders at their positions, the batter at the plate, every pitch thrown, the swing, the ball's flight, the fielder chasing it and the throw, and runners going round the bases, with a broadcast-style scoreboard (balls, strikes and outs) and name tags for the pitcher (with a pitch count) and the batter. You manage your side: pitchers tire past their pitch limit, Iona stops the game to ask about a tired pitcher, a closer or a chance to pinch hit or pinch run, and Make a move (M) lets you change pitchers, pinch hit or pinch run between batters. Box scores during and after every game (B), a Stats page with this season, last season and career numbers (AVG, OBP, SLG, ERA, wins and more) and league leaders. Batters have a new Speed rating. Games left halfway resume. Also: double plays, stolen bases (Iona sends fast runners; you can send one from Make a move), defensive changes late in close games, and pitchers who need rest (starters go every fifth day). The batting numbers stay those of the tested simulation. 52 checks.
- Diamond Manager v0.4.0 (2026-10-11, DM-T): a trade finder, as Evan asked. On the Trades page, press Find a deal on any player in the league and Iona works out the cheapest offer that club would take (one or two of our players, from the roster or the farm club), with Make this trade or Change it in the trade table. Shop one of our players to hear the best one-for-one offer from each club. In the trade table, What would make it work? ticks the cheapest extra players the other club wants. Farm club prospects can now be traded (farm to farm), and a young player's ceiling now counts toward their trade value. 41 checks.
- Diamond Manager v0.3.0 (2026-10-11, DM6): the draft and player development, as Evan asked. Every player now has a ceiling (the best they can become); young players grow toward it each winter, faster when they play every day and with training rooms, and players past 30 slip. Your scouts read ceilings to the nearest 10, then 5, then exactly as the Scouting office grows. Each winter after the final comes a three-round draft of 24 prospects, worst record first; pick yourself, pass, or let Iona pick. Drafted players join a farm club of up to six, play every day there and cost nothing against the budget; call them up when ready, or send down a player 25 and under (their contract still counts). Past 25, farm players leave for free agency. Old saves get ceilings and an empty farm club. 37 checks.
- Diamond Manager v0.2.0 (2026-10-11, DM-B): your choices now matter. The playtest found that an active manager won no more than one who did nothing. Now the owner's budget starts at $10.5M (old saves get +$3M once), two standout free agents reach the market every winter, league-minimum players are always available and do not count against the budget (so a roster can always be filled), training rooms add two points a level, the owner rewards climbing seasons more, and Iona gives her opinion on trade offers. Fixed: a player from another club could arrive with an already-ended contract. In 24 simulated leagues an active manager now wins about 4 to 5 more games a season and reaches the final about one season in five. 27 checks.
- Little Ranch v0.16.0 (2026-10-14, LR16): the meadow ball. Tap the ball in the grass and it rolls; the baby runs over and kicks it. Every third kick is one happy thing. Nothing to miss. At night a tap only boings. Quiet with the sound off; nothing saved.
- Little Ranch v0.15.0 (2026-10-14, LR8): spoken words. The device's own voice says the creatures' names, the colours (flowers, paint, wagon cars) and the foods, and "Night night" once at bedtime. Nothing to read, no microphone, quiet with the sound off, nothing saved.
- Little Ranch v0.14.0 (2026-10-13, LR7): the bedtime routine. At sunset the sky waits while the baby gets ready for bed: tap the toothbrush (foamy brushing), then the cup (a big drink), then say goodnight to each friend (the flowers close with a yawn; the Pebblit waves when it's visiting). Then the lullaby and sleep, as before. Never stuck: a step left alone does itself after a few seconds. Quiet with sound off; nothing saved.
- Little Ranch v0.13.1 (2026-10-13, LR-POLISH-1): finishing touches after a toddler-rules pass over the Snack Kitchen, the friend, rain and the hat basket. The hat basket no longer overlaps the paint sign's post (wide screens: a slightly smaller basket left of the post; tall: a little lower), and at bedtime the friend curls up beside the baby instead of over its tail. Every new tap target checked at 80 px or more on tablets.
- Little Ranch v0.13.0 (2026-10-13, LR6): the hat basket. A woven basket at the field's left edge; tap it and a hat hops onto the baby's head with a giggle. Each tap brings the next: a straw sun hat, a party hat, a crown, a flower crown, a cowboy hat, then bare-headed and round again. The hat stays on while she plays. Also: on wide screens the right-hand rain puddle moved out from behind the baby. Quiet with sound off; nothing saved.
- Little Ranch v0.12.0 (2026-10-13, LR5): rain and puddles. A smiling cloud floats in the sky; tap it for soft pattering rain (another tap keeps it going). When the rain stops, two puddles shine on the grass and a rainbow comes out. Tap a puddle and the baby runs over and jumps in with a splash. The puddles dry after about a minute; no cloud at night. Quiet with sound off; nothing saved.
- Little Ranch v0.11.0 (2026-10-13, LR4): a second friend. On about half of visits a baby Pebblit wanders in and settles beside the baby. It eats from the bowl too, gets bubbly with the sponge too, and a tap on it makes the two babies nuzzle, with hearts. At bedtime it curls up asleep too. No words, nothing to fail; quiet with sound off; nothing saved.
- Little Ranch v0.10.0 (2026-10-13, LR11): the Snack Kitchen, Little Ranch's third place. Tap the snack-bowl sign on the hilltop: four big foods (berries, a carrot, a lemon, broccoli) and one bowl. Tap a food and it hops into the bowl and the baby eats it: berries get a happy yum and hearts, the rest get a funny face (puffed cheeks, a sour squeeze, a tongue out), never a wrong answer. Three bowls of berries and it's full, cheers and walks home. Barn picture goes home anytime; quiet with sound off; nothing saved.
- Little Ranch v0.9.0 (2026-10-13, LR10): the Little Wagon, Little Ranch's second place. Tap the wagon-wheel sign on the hill: two babies wait by a red and a blue car. Tap each one and it hops in and waves, then tap the wagon and a gentle ranch creature pulls it down the valley. Tap the windmill (it spins), the pond (splash) and the woolies (baa) as they go by. A coloured gate stops the wagon: tap any car and it swings open with a cheer, and the car of the gate's colour gets the bigger cheer, so nothing is ever wrong. At the end of the road the babies hop off and walk home. The barn picture goes home anytime. No words, nothing saved.
- Little Ranch v0.8.0 (2026-10-13, LR3): the singing flowers. A row of five big, smiling flowers in the meadow; tap one and it sings its own note (C, D, E, G, A, so any order sounds sweet) and bobs, and the baby dances. Run a finger along the row for a little song. At night they close and sleep. Quiet when the sound is off; no words, nothing to fail.
- Little Ranch v0.7.0 (2026-10-13, LR-C1): the first five minutes alone on a tablet. After a few quiet seconds, the first thing she hasn't tried yet glows softly and bobs (then each in turn), so a three-year-old playing alone is never stuck; at night the sleeping baby glows (tap to wake), in the Paint Shed the next part to colour. Where big tap zones overlap, the nearest thing wins (a tap on the baby's head beside the bush tickles the baby), and the paint pots have room between them on a portrait tablet. Still no words, no start screen, nothing to fail.
- Little Ranch v0.6.0 (2026-10-13, LR9): the Paint Shed, Little Ranch's first place to visit. Tap the paint-drip sign at the ranch's edge: inside are four fat paint pots and a big outline of the baby. Tap a pot, then tap (or drag over) a part to fill it, with no fiddly edges; when every part has colour, sparkles and a cheer, and the painted baby walks back out to the ranch in its colours until bedtime. The barn picture goes home at any time. No words, nothing to fail, nothing saved.
- Little Ranch v0.5.0 (2026-10-11, LR15): a cleaner grown-up panel. It's a rounded card with drawn icons and one-line labels, plus an X and a tap on the backdrop to close. 'Back to play' now works on Android, where it did nothing in a WebView because the buttons relied on the browser turning a touch into a click. When the game runs inside a standalone app (`?app=1` or a `window.LittleRanchApp` bridge), the panel shows just Replay, Sound and Exit.
- Little Ranch v0.4.0 (2026-10-11, LR14): the moon's song. At night, while the baby sleeps, tap the moon three times and it softly plays Twinkle Twinkle Little Star while the stars twinkle in time; the baby sleeps on with a little smile. No words, nothing to fail; quiet when the sound is off.
- Little Ranch v0.3.0 (2026-10-11, LR13): the sun surprise. In the daytime, tap the sun and it gets a little brighter each time; on the fifth tap a big rainbow arches over the field and the baby looks up and cheers, then it fades and you can do it again. No words, nothing to fail.
- Little Ranch v0.2.0 (2026-10-11, LR12): once the baby is asleep, six taps on it wake it up for a fresh sunny day. Each tap it stirs and its zzz shrink; on the sixth it wakes happy and the sky brightens from night to morning. No text, nothing to fail.
- Little Ranch v0.1.1 (2026-10-10, LR2): feeding works again after switching to and from Peekaboo, and rotating/resizing the screen keeps the baby and active toys in place. Existing sound preferences are preserved. [Review and before/after captures](docs/screenshots/little-ranch-lr2/README.md).
- **2026-10-10, RB1.9 (pending review):** An isolated third-person 3D Lantern Rest trial with original procedural people/furniture, a following camera, real shadows and modular eight-slot equipment previews. Existing Realmbound gameplay and saves are untouched. No version bump.


- Ember Bricks v0.1.0 (2026-10-11, AC3): keep a coal off a baker's peel until the commons kiln is lit. [Play](games/ember-bricks/) · claimed on `guest/ember-bricks`, not merged. Hub stays v1.5.1. Brisket's Crossing is a separate cabinet.
- Brisket's Crossing v0.1.1 (2026-10-12, AC3.1): recovery/release gating after a hit, keyboard start and readable responsive artwork/captions. [Play](games/briskets-crossing/) · [verified release](docs/playtests/brisket-ac3-1/README.md), #180 merged as `19a7ee37`; old v1 scores retained. Hub unchanged.
- Brisket's Crossing v0.1.0 (2026-10-10, AC3): help Pell's mule cross the wagon roads and the log jam, then light the far-bank lanterns. [Play](games/briskets-crossing/) · [PR #160](https://github.com/ecbarish/generations/pull/160), merged (`a7fac81`). Hub stays v1.5.1. Ember Bricks is a separate cabinet.
- Starfall web preview (2026-10-10, guest): `play/starfall/` rebuilt from main `28cee8c`, so the preview shows the new frontier town: the scrolling stockade, the side-on gate, the fitted smithy and tavern, and evenings. Pack only (3.23 MB); the engine is unchanged. The Come Play picture is refreshed. [Build notes](play/starfall/BUILD.md)
- Godot Starfall (2026-10-10, SF2.6 follow-ups, guest): evenings now look like evenings. A gentle cool tint settles over the town through the second half of the day and lifts early next morning, while lamps, lit windows and the forge stay bright. It only changes the picture; the day runs as before. The training yard now also blocks the row its top fence stands on, so nobody walks through the fence. [Before and after](docs/screenshots/starfall-evening/before-after.png)
- Lighthouse Watch v0.1.1 (2026-10-10, AC2.1): the harbour keeps its proportions on phones and wide screens, with round bursts and taps mapped to the fitted sky after rotation. [Checks and before/after pictures](docs/playtests/lighthouse-watch-display/README.md).

- Godot Starfall (2026-10-10, ART-SF-7, guest): the west gate is now a real gate. It has two posts on stone footings, a beam overhead and its two doors standing open inside the town; before, it was just a gap in the palisade. The smithy and tavern are redrawn two tiles wide, so they fit their plots instead of spilling over. The smithy gets back its water barrel and grindstone by the door. [Before and after](docs/screenshots/starfall-gate-fit/before-after.png)
- Godot Starfall (2026-10-10, SF2.6 / H4, guest): Starfall's own place. The town is now a log-walled frontier stockade drawn with its own ART-SF pictures instead of Larkhaven's cottages: pines outside, a palisade with the gate in the west wall and a watchtower beside it, and a mud road running east past the square with the Guild Hall, the job board and the well, then the Lantern Inn and the plots. The map is bigger than the screen and scrolls as you walk. Finished buildings use their new pictures and footprints. Old saves keep every building, and if you were standing where a wall is now, you start on open ground nearby. [Screenshots](docs/screenshots/starfall-own-place/)
- **2026-10-10, RB1.7 (PR #153, pending review):** Realmbound inns have sleeping corners with linen cupboards, dining tables with chairs and hearth seating. The central arrival route stays clear; existing resting and exits work as before. No version bump.

- 2026-10-10 — Wildbond Godot, WB-ROOF-149 (#154): planned tap routes now avoid roof collision, so the witnessed Larkhaven/Sunthread taps complete. Native regression coverage; web preview export follows after merge.
- **2026-10-10, RB1.8 (PR #155, pending review):** Realmbound walkers show front, rear and profile poses. Walkable scenes cast object silhouettes, room side walls join smoothly, fireplaces contain their flames and interiors have slightly steeper framing. No version bump.

- 2026-10-10 — AR2.4 / X2 (#158): guide and playtest links/pictures checked; all 140 local references, 22 images and desktop/phone views pass. No reader-page changes needed.

- Arcade v1.5.1 (2026-10-10, AR2.11, Tell us): every browser game's ⚙ Settings now has a "Tell us" row (Share feedback, Report a bug, Suggest an idea) that opens a GitHub issue with the game and version filled in, plus a ten-minute playtest script on [Come Play](playtest.html#script). Little Ranch stays without links on purpose. Lighthouse Watch joined it after both merged.
- Lighthouse Watch v0.1.0 (2026-10-10, AC2): the second arcade cabinet, in the missile-defence shape. Storm sparks fall on four harbour boats; tap the sky (or aim and fire) to burst them with the lighthouse beam. Nights speed up, sparks split from night 3, a lost boat comes back every third night, three initials on a local high-score board, two-player turns. [games/lighthouse-watch/](games/lighthouse-watch/)
- Realmbound (2026-10-10): full ability names are larger on phones, desktop and ultrawide; wrapping keeps them readable, with separate shortcuts and cooldown counts.
- Otherworld (2026-10-10): choose a world directly from the Archivist's introduction, or keep reading; world, gift and name decisions remain yours.

- Design (2026-10-10): shared scene/interior layout outline, distinct Larkhaven home briefs, real entrance-input checks and small follow-up tasks for any assistant.

- Tell us (2026-10-10, AR2.11): every browser game's ⚙ Settings now has a "Tell us" row (Share feedback, Report a bug, Suggest an idea) that opens a GitHub issue with the game and version filled in, plus a ten-minute playtest script on [Come Play](playtest.html#script). Little Ranch stays without links on purpose.
- Lighthouse Watch (2026-10-10, AC2): the second arcade cabinet, in the missile-defence shape. Storm sparks fall on four harbour boats; tap the sky (or aim and fire) to burst them with the lighthouse beam. Nights speed up, sparks split from night 3, a lost boat comes back every third night, three initials on a local high-score board, two-player turns. [games/lighthouse-watch/](games/lighthouse-watch/)
- Godot Wildbond (2026-10-10, WB-PREVIEW): refreshed playable web pack with battle practice, the Thornwood trail, Lighthouse Spire and Champion rematches; updated guide and verified old journeys, browser reloads and phone-to-ultrawide screens. Build notes.

- Godot Wildbond (2026-10-10, WB2.4 / H8, guest): the last two homes in Larkhaven. Two new cottages you can walk into, like the inn and the shop: Pip's home, where his mum is (and something Pip left by the window for you), and his gran's cottage by Juniper's, where she hums the harvest tune (and a jar of berries she picked too many of). Old saves standing where a cottage now is step out in front of its door.
- 2026-10-10: ART-SF-6 — original frontier props (barrel, crate, firewood, lantern, cart, bunting, empty plot) on one indexed sheet, with footprint metadata and a scale contact scene; assets only.

- 2026-10-10: ART-SF-5 — original frontier shops, well, job board and training yard, with footprint metadata and silhouette/contact review; assets only.

- 2026-10-10: ART-SF-4 — original Guild Hall and two-storey Inn, lit/unlit windows, stone footprints and scale contact sheet; art assets for review.

- 2026-10-10: ART-SF-3 — original pine forest edge, three tree sizes and clearing props, with footprint metadata and a scale contact sheet; asset review only.

- Starfall art (2026-10-10, ART-SF-2): original palisade runs, corners, ends and stakes, open/shut gate and lit/unlit watchtower, with footprints and a scale contact scene. Game integration remains SF2.6.

- Starfall art (2026-10-10, ART-SF-1): original frontier ground atlas, with moss variants, joining mud roads, packed earth and stone footings. Scale/contact patch and rerunnable generator; game integration remains SF2.6.

- Little Ranch v0.1.0 (2026-10-09, LR1, the smallest test): a toy for ages 2 to 4. A baby Cindercub to feed, bathe in bubbles and play peekaboo with behind the bush, until it yawns, the sky turns orange and it curls up to a lullaby. No reading, nothing to lose, no links out; grown-ups hold the corner lock for three seconds to leave or turn the sound off.
- Diamond Manager (2026-10-09, DM2 playtest): people on the field grow with the screen, Iona's welcome says how much budget room you have, and the owner now rewards a better losing season. Report: [docs/playtests/diamond-manager-1.md](docs/playtests/diamond-manager-1.md).
- Godot Wildbond (2026-10-09, WB5.1): the Lighthouse Spire opens after the Champion. Orla runs escalating three-partner floors from level 75 upward, with a full rest every fifth floor and the best floor saved; every defeated Warden also offers progressively stronger Champion rematches without re-awarding badges.
- Godot Wildbond (2026-10-09, playtest fixes, guest): the workbench's "Have it made (N coins)" button is no longer cut off (a row of buttons now sizes itself to its words), and "End of the trial..." no longer stays on screen after the first battle: the note now says your partner walks with you and the road leads to Thornwood, and it clears at the next door or road.
- Godot Wildbond (2026-10-09, WD4a): Thornwood is now three connected places—a winding trail, the original settlement, and Old Root Grove. The grove is a return spot opened by bringing a Stone creature, with a stronger chance to find Sunspark and a small Elderhorn clue; pre-expansion Thornwood saves keep their map and coordinate.
- 2026-10-09 (WB6.4, guest): guides/wildbond.html, a field guide for the new Wildbond (play/wildbond/): first steps, the element chart and Maren's ranch, with eight real captures of the early preview; linked from guides/index.html.
- Realmbound (2026-10-09, RB1.4): larger phone controls; notebook, dialogue and action bar fit portrait/landscape screens and larger text; XP bar clears ultrawide controls.
- 2026-10-09 (AC1, guest PR #119): Storm Front harbour cabinet, original cloud and lighthouse art, crumbling walls, gull bonus, three-initial scores and two-player turns. Keyboard, touch and gamepad controls; shared sound and settings.

- Arcade v1.5.0 (2026-10-09, AR2.12, the front door): one homepage style, the arcade hall (Evan: "make that one the ultimate one"); the living world and the road are gone and their vote is closed. Games sit in sections by kind (Adventures, Build and manage, Sports, Stories, Something different), each saying what its games are like, with buttons to jump to a section. Every game's card says what you do and its controls before you press Play. The hall's name labels no longer run off the left edge, and cabinet names fit on phones.
- Studio (2026-10-09, C4/E7): a lighting and music tuner. Pick any Realmbound zone or Wildbond area and slide its fog, shadow strength and colour grade over a live preview drawn with the arcade's light engine; pick any Wildbond, Realmbound or Starfall Guild tune and play it with its tempo, pitch and lead instrument changed. Preview only: tweaks stay in this browser (studio-tuner-v1, never a save) and the games don't use them yet.
- Wildbond (2026-10-09, water and phones held upright): the ponds, rivers and sea are our own art too (still water, a glint, lily pads), so none of the borrowed tiles are left in Wildbond's world. Holding a phone upright now shows a "Turn your phone sideways" card, and the game waits until you do.
- Wildbond (2026-10-09, our own art, part 1): Wildbond no longer looks like the other games. Its ground, trees, bushes, flowers, cottages and Maren's barn are now our own art: deep valley greens, broadleaf trees and dark pines, whitewashed cottages with slate-blue roofs and chimneys, and a red barn with a gambrel roof. The art direction, written so the look can grow toward 3D, is in docs/art/wildbond-art-direction.md.
- Wildbond (2026-10-09, Evan's playtest notes): a How to play page shows the controls for a keyboard, a phone and a gamepad side by side (the one you're using is marked). It opens before a new journey, from a new "How to play" button on the title page, and from the field book's Settings page. Roofs are solid now: the path behind Maren's barn (and a corner of Sunthread's hall) is closed, so you're never drawn walking across a roof.
- Wildbond (2026-10-09, WB6.1-6.2): play on a phone or with a gamepad, and a Settings page. On a touch screen a walking pad sits in the bottom-left corner and one button in the bottom-right says what it will do ("Talk", "Feed", "Meet", "Read"); taps still walk you anywhere, and every menu is tapped directly. Gamepads work too (the stick or the cross to walk, A to talk, B to go back, Y for the book). The field book has a fourth page, Settings: music, the sounds of each place and sound effects each have their own volume, larger text for speech, a faster battle pace (only the waiting shortens) and when to show the phone buttons. Settings stay with the device, whichever journey you play. The web preview is rebuilt.
- Diamond Manager v0.1.0 (2026-10-09, DM1): the baseball game becomes one you manage, after Evan found the batting game hard to read and harder to hit. Take over the Brackenport Lanterns: watch or sim each game with a play-by-play, set the batting order, trade (the other club says yes or how far apart you are), sign free agents, re-sign or let go, and spend the gate money on five ballpark upgrades. 30-game seasons, a best-of-three final, aging and contracts in the offseason. The batting prototype stays at games/diamond-career/ but leaves the shelf. Its saves are kept, but the arcade page now reports and resets Diamond Manager instead; the old prototype is reachable from Come Play. Plan: docs/plans/sports-management.md. tests/diamond-manager.html: 18 checks.
- Arcade (2026-10-09, playtest pass 1): [docs/PLAYTEST.md](docs/PLAYTEST.md) scores every game on six newcomer questions (what to do, controls, the core loop, readability, fun, phone) and sets the bar a game must pass before it ships; `tools/playtest/first-look.cjs` takes the screenshots.
- Wildbond (2026-10-09, WD2 part 1): four new body shapes, so whole families stop sharing one outline. Tidewyrm, Deeptide and Rillwhisk are serpents that ripple along the ground; Bogbough, Cairnclasp and Siltjaw are turtles with plated shells; Veilmote, Fogsail and Dawntassel are moths drifting on slow wings; Orchardroot, Flintroot and Meadowmantle are tree-folk on root feet. Picture: docs/screenshots/wildbond-wd2/new-shapes.png.
- Realmbound (2026-10-09, RB1.5): opened conversations wait for their reader; Focus fallback waits for the first victory, then gives the existing fifteen seconds. QuestHelper and background hunting respect dialogue. The sun and clouds sit below the title and health frames.
- Wildbond writing handoff (2026-10-09, T58): three inspectable late observations, Toren and Isolde's final-truth conversation, four depth-return lines and eight Warden responses. Placement contract; no playable behavior changes.

- Studio (2026-10-09, E5 part 1): creature and quest viewers. The Studio lists Wildbond's creatures, moves, evolutions and wild tables (browser and Godot) and Realmbound's quests, and marks in red anything the game checks would reject, with the reason. Today's data has no problems. Read-only; 8 new Studio checks.
- Studio (2026-10-09, E4 part 1): a text browser. The Studio now lists every line of dialogue, quest text, creature and item name and description in all eight games (browser and Godot), about 4,700 pieces, read straight from the games' own files, with a search box, game and kind filters, and where each line lives (file, line and data path). Read-only. 26 new checks in tests/studio.html.
- Otherworld (2026-10-09, X3): consistent character titles and Pocket Space wording; corrected the arcade summary to say "2 lives lived".

- Godot Starfall (2026-10-09): the apothecary's apprentice. Brew four batches yourself and Fen walks in, wanting to learn; for six coins a day Fen keeps the pot going whenever herbs come home. 130 checks pass.
- Wildbond (2026-10-09, WB3.6b): levels keep pace with the journey. A level used to cost about 24 wild wins at the start and nearly 400 by the last areas (the browser game's reward grew more slowly than the XP needed, which an idle game hid). Now a win is worth a share of the level you're fighting at, so a level costs about 12 even-level wild wins all the way through; trainer battles are worth more, stronger foes a little more, weaker ones less. Level caps still hold each area's pace.
- Wildbond (2026-10-09, WD1): the numbers are off the screen. The line of badges, lures, coins and Wilddex counts in the corner is gone; in its place is your satchel, with a pin on its strap for each badge, and tapping it (or Tab/J) opens the field book, which has a new Satchel page for your coins, lures, berries, badges and keepsakes in words. A place's name now shows large in the middle of the top of the screen when you arrive, with a dark outline so it reads on faded ground, then fades. Also fixed the late-game stall ChatGPT's pacing test found: a creature whose every move is still resting (Deeptide at Halen) no longer opens a menu with nothing to pick; it catches its breath while the battle runs on, and you choose as soon as a move is ready. All Wildbond checks pass (287 with the sound effects from main).
- Godot Starfall and Wildbond (2026-10-09): sound effects. Talking, the board, coins, the forge (a clang for a good strike), the tap, the brewing pot, Hob's crew, the town's rank and good or hard days in Starfall; every element's hit, healing, the lure, a creature choosing you, wins, level-ups, the shop, the field book and badges in Wildbond. N turns them off. From the Ninja Adventure pack (CC0); the list is in docs/learning/assets.md.
- Godot Starfall (2026-10-09): feelings over heads. A heart for a fine pour or fine gear, a smile after a meal you served, "..." when someone has waited too long at the counter, "!" when they want a word, a broken heart when someone leaves, and now and then very low or very high spirits. Wildbond's trainers show the same "!" bubble when they spot you. 127 Starfall and 282 Wildbond checks pass.
- Arcade housekeeping (2026-10-09): both Godot games now save safely (a spare file first and the last good save kept as a backup, so a crash or a closed tab can never cost a journey or a town); the Wildbond web preview is a fifth smaller (its place sounds are stored as OGG and places that share a tune share one file); one command runs every check (`node tools/run-all-checks.cjs`) and GitHub now runs them on every push and pull request. Wildbond 277 and Starfall 119 Godot checks pass, and all eight browser pages.
- Starfall planning (2026-10-09, T57): [four seasonal village chapters](docs/plans/starfall-village.md#sf33--t57-four-chapters-in-the-same-village), each with a threat, festival and newcomer. Design handoff only; essential story never waits for a calendar date.
- Wildbond pacing (2026-10-09, T56): actual Godot late-area and league diagnostic, reproducible without player saves. Reports progression deficits and late move cooldown stalls; no gameplay tuning.
- Wildbond writing audit (2026-10-09, T55): final-truth clue fit and three proposed late observations for Claude's review. No new playable dialogue or behavior.
- Godot Starfall (2026-10-09): the Tavern. Build it on a plot and adventurers with savings drop in each evening; you pour, and a well-judged pour earns a tip and lifts their spirits. Pour enough and Tamsin asks to run the tap. Leave it unserved two evenings and it shuts its shutters until you open it again. Where you build matters a little: near the inn the room is livelier, and a smithy beside the training yard makes practice count double. 116 checks pass.
- Godot Wildbond (2026-10-09): the homecoming. After you beat the Champion, Maren and Isolde are waiting at the league gate with Wren, Avenne walks down to join them, and everyone quiets for water and rest. Every Warden now welcomes you back as Champion. Written by ChatGPT. 273 checks pass.
- Wildbond content (2026-10-09, T54): exported post-Champion gate scene and eight Warden return conversations. Staging/dispatch contract. New fields only; Godot integration remains with Claude.

- Wildbond finale handoff (2026-10-09, T53): existing league script, an optional homecoming and a thread payoff map for Claude's Godot build. Writing contract. Unresolved mystery truths remain open; no playable behavior changed.

- Godot Wildbond (2026-10-09): the Returning Light League. With all eight badges the road north from Farwatch opens: Wren waits at the gate, then four courts in order (listening, shelter, shared work, an honest record) and Champion Avenne on the terrace. Nelva heals your team between rooms; lose a court and the courts begin again. Win, and everyone you met is waiting at the gate. The new Wildbond can now be played from start to finish. 269 checks pass.
- Godot Starfall (2026-10-09): every adventurer now has a three-part story. Kaito, Hana and Sora, who arrive as the town grows, each have their own (a bow that sings, a knight learning to listen, a monk learning from real people), and Aki, Ren and Yuna each get a closing chapter. Written by ChatGPT. 106 checks pass.
- Godot Wildbond (2026-10-09): the seasons come alive. Wild creatures shift with the season (a few visitors favour one season and are rare in the others), everyone has a word about the time of year, and on festival days Maren invites you to join in: plant a flower that stays at the ranch, run a lap with your partner, fill the trough for the harvest supper, or make a gift at the workbench and give it to someone in town. Each festival gives a keepsake, kept in your field book. 260 checks pass.
- Starfall writing handoff (2026-10-09, T52): three-beat arcs for Kaito, Hana and Sora and closing beats for Aki, Ren and Yuna. [Additive JSON and integration contract](docs/lore/starfall-member-stories.md); not playable until Claude wires it in.

- Wildbond festival writing (2026-10-09, T51): four traditions, Maren and Pip conversations, activity invitations/completions and cosmetic keepsake names. Integration contract. Exported writing only; the calendar and activities remain Claude's Godot work.

- Wildbond content handoff (2026-10-09, T50): four seasonal encounter tables per region, four existing visitors rare year-round, and 96 seasonal observations for route residents. Schema and canon boundaries. Export-only; Classic's encounters and conversations stay unchanged, with no release bump.

- Godot Wildbond (2026-10-09): festival decorations in Larkhaven. Planting Day ties ribbons on the fences and sets out a seed table; the Long Light strings lanterns over the street; the Harvest Lanterns puts carved lanterns by every door and a supper table on the green; the Midwinter Hearth hangs garlands of coloured lights on every house and raises a big tree with a star and gifts. On the real calendar, the Midwinter Hearth falls on 20 to 31 December.
- Godot Wildbond (2026-10-09): the four seasons. The world keeps its own calendar (a season is about two and a half hours of play): blossom and petals in spring, orange trees and fallen leaves in autumn, snow on the roofs and fields, frozen ponds and falling snow in winter. The date is in the field book; press C there to follow the real calendar (winter in December) or keep one season. Festivals come next. 254 checks pass.
- Godot Wildbond (2026-10-09): Farwatch Reach, the eighth and last area before the league: a stone lookout with a lamp room, the harbor house with nets drying, a pier with shore lanterns, Rysa's open ledger and the sound of waves. All eight areas are now in the new Wildbond. 245 checks pass.
- Godot Wildbond (2026-10-09): Sunthread Commons, the seventh area: a timber meeting hall with pennants on its turf roof, a sunny forecourt where Pell, Nesla and Warden Halen wait, Mirel's mending frame, the weaver's bench with four braided ties, nursery beds with green ribbons, and a bright tune. 239 checks pass.
- Wildbond build handoff (2026-10-09, T49): Sunthread and Farwatch briefs gather current exported routes, people, creatures, clues and badge payoffs. Proposed staging is explicit; stale Warden levels and the historical future-finale paragraph are flagged. No gameplay or version change.
- Realmbound v1.8.0 (2026-10-09, T48): Walk the road opens an optional town approach, the Lantern Rest inn and a courier's camp. Talk by the hearth, rest at the usual pace or buy a potion; connected paths preserve existing travel and combat. All eight test pages pass. No release version change.
- Godot Wildbond (2026-10-09): trees stand at their true height. Walk behind one and its crown passes in front of you, see-through so you never lose yourself, and washed out like the world around it until the colour comes back. Signs and things on the ground are never hidden. 234 checks pass.
- Godot Starfall (2026-10-09): good and hard days show in the street. Each evening says how the day went; a run of good days hangs bunting, brings more work to the board and draws travelling adventurers (Mirelle and Tobin); hard days quieten the board, and someone who loses heart walks out the gate, but may come back when things improve. 104 checks pass.
- Godot Wildbond (2026-10-09): Hollowecho Hills, the sixth area: the bell keeper's stone house with two bells swaying under the eaves, the surveyor's cord and chalk arrows, cave mouths, resting stones by Warden Senna's cave, low mist and a quiet tune. 232 checks pass.
- Wildbond build handoff (2026-10-09): Hollowecho area brief gathers the existing route, people, teams, creatures and woven clues for the Godot build. It separates proposed staging from canon and flags Senna's stale documented team levels; gameplay is unchanged.
- Arcade (2026-10-09): the current Wildbond and Starfall previews have screenshot cards and direct doors on the launcher. Classic games and progress remain separate; first-load and save guidance is explicit. Keyboard road panning keeps focused doors visible. [Checks and scope](docs/launcher-previews.md).
- Godot Wildbond (2026-10-09): Stillreed Basin, the fifth area, is open: wooden footbridges over the river, its trainers and Warden, the sound of running water and its own tune, the ferry skiff moored at the landing with a sign you can read, the current running down the river, cattails, windfall under the orchard and dragonflies. 225 checks pass.
- Local helper (2026-10-08): preserve the runtime tool-permission order in both task modes; 19 runner checks pass.
- Otherworld v0.4.0 (2026-10-08): all eleven soul memories open practical uses across worlds; six people remember help, harm and repaired trust within a life. Promised cart journeys, shared winter reserves and witnesses happen in portrait conversations. Old saves and Return retain their rules.
- Wildbond v1.8.1 (2026-10-08): early-road heritage recognition (T45): Eleven existing early-road people and all four Wardens have a distinct line for each origin, with clues recorded in the thread ledger. The existing Godot export carries all 60 reactions; Classic conversations and gameplay stay intact. Claude wires the data into Godot; no release bump.
- Accessibility (2026-10-08; Realmbound v1.7.0, Otherworld v0.4.0, Diamond Career v0.4.1): Shared dialogue and Settings respect focused controls; complete scene lines are available to screen readers. Realmbound has named walking destinations inside its world. Larger text, visible focus and opaque reading surfaces improve the launcher, Realmbound, Diamond Career and Otherworld. [Verification and remaining gaps](docs/accessibility.md). No release version change.

- Realmbound v1.7.0 (2026-10-08): shared creature species and short hunter observations appear beneath beast targets, covering all 31 zone beasts and 17 dungeon encounters. Local names, palettes, pets and combat stay the same; the normalized catalogue exports from Wildbond data.

- Realmbound v1.7.0 (2026-10-08): walk into the Trainer and Stable, arrange guild work at the board and supplies at the chest, and meet quest givers in town. Carried pages keep records; service choices happen over the world. Old saves and existing prices are preserved.

- Local helper (2026-10-08): queued local tasks use OpenCode, attach the project primer and lessons, and stop for failed tools or incomplete answers. Reports and edits require review; source in tools/local-ai/.

- Otherworld v0.3.0 (2026-10-08): the Ashen Throne opens: Kael, a fallen house, three costly gifts, five final outcomes plus a death route, Return's remembered dawns and cross-world knowledge. The guide now covers all three worlds.

- Wildbond v1.8.0 (2026-10-08): four later-road witnesses, fair clues in signs and Warden lines, and small mysteries answered after each badge. Heritage recognition is ready as exported data for the Godot areas.

- Otherworld v0.3.0 (2026-10-08): Hearthmere opens: the Reedlight Inn, Puddle, three gifts with real costs, a winter that answers your choices, four endings and memories shared with Asterhold.

- Realmbound v1.6.0 (2026-10-08): the world fills the window, with a Quest Journal and Satchel opened over it, a folded road map and all existing pages in the Field Kit. Reading pauses the world; portrait scenes remain in place. Four sizes checked, no save or balance changes.

- Wildbond v1.8.0 (2026-10-08): fourteen new creatures across eight empty family/element pairs, three long growth lines, three never-evolvers and a conditional Saillet branch authored for Godot. Reach lore maps all 31 zone beasts without changing Realmbound. Browser roster: 107; 1,485 checks.

- Diamond Career v0.4.0 (2026-10-08): the scene fills the window; locker, calendar, notebook and pay envelope replace the side panel. A deliberate second-month road term visits three parks with bus preparations, local people and calendar salary; 122 checks.

- Previews and a trailer (2026-10-08): the new Wildbond and Starfall play in the browser (play/wildbond/, play/starfall/), and a one-minute trailer opens the Come Play page.

- Come Play page (2026-10-08): playtest.html is now the page to send friends: what each game does today, where it's heading, what playing feels like, first steps and help if you're lost, pictures, and Wildbond's element chart. Wildbond v1.7.1: the starter page shows each stat's number, and the bars measure against the strongest creature known (120), said on the page. Wildbond Godot: the same yardstick on every creature page, and your partner steps round to stand beside you instead of peeking over your head.
- Otherworld v0.2.0 (2026-10-08): a living Lanthorn over three days, visible locked choices, consequences for every gift, changing bread prices and neighbors, and memories recognized by the Archivist. Reload-safe scenes and endings; 831 checks.

- Realmbound (2026-10-08): illustrated guide to walk-in Inn and Smithy services and level-55 guild commissions, with costs generated from the game data.

- Diamond Career v0.3.1 (2026-10-08): batting you can see. Nothing covers the field while the ball is coming: tap anywhere on the field (or press Space) to swing, a circle at the plate lights up at the moment to swing, the controls sit high on the field clear of the plate, and the at-bat box says plainly how to hit (Evan's report).

- Realmbound v1.5.0 (2026-10-08): level-55 guild commissions at the Smithy, with rare gear for every class and slot, visible previews and complete supply/coin costs before confirmation.
- Checks (2026-10-08): Otherworld browser tests restore recovery backups as well as saves and hub progress; a 35-check regression page covers failures, exceptions, timeouts and overlapping clicks.


- Realmbound v1.4.0 (2026-10-08): regional town layouts, Fenwatch boardwalks, Lanternrest snow, walk-in Inns and Smithies with keepers offering rest, scrap sales and repairs.

- Realmbound v1.3.0 (2026-10-08): ten guild story choices can now hurt a member's trust, with a way to make amends by the hearth (ChatGPT); story text rewritten in the world's words (Claude). Illustrated guides for Realmbound, Diamond Career and Otherworld, and Realmbound tips.

- Realmbound (2026-10-08): ten guild stories gain warned choices that can hurt trust, immediate portrait responses and one-time conversations to make amends; older decisions keep their original endings.

- Guides (2026-10-08): real game pictures, a Realmbound tips booklet, and starter guides for Diamond Career and Otherworld.

- **Diamond Career v0.3.0 (2026-10-08):** Contact/Power choices and results on the field; off-plate and good/weak-contact explanations; earned Eye cue reliability explained by Iona in a portrait scene and her notebook. 102 Diamond checks pass. No version bump.

- Realmbound v1.2.0 (2026-10-08): three personal story moments for every guild adventurer, unlocked by present party time, mood and friendship. Remembered decisions have two lasting narrative outcomes; Auto never chooses them. Conversations happen in the physical hall; the Guild tab only records what was heard. Old saves, independent supply favors and rejoining members keep their progress. All seven test pages pass (6,683 Realmbound checks); phone, laptop, desktop and ultrawide checked. No version bump; PR #49, docs/realmbound-member-stories.md.
- **Wildbond v1.7.0 (2026-10-08):** twelve new roster definitions fill ten family/element gaps; eleven available through early-road encounters/evolution, including single-form Hearthlaugh. Veilmote reserved for a future encounter. Proposed shared-catalogue habitats; 1354 Wildbond checks pass.

- Realmbound v1.1.0, onboarding (2026-10-08): a skippable arrival ends on the existing first questgiver, followed by optional contextual guidance for Focus, loot, reward choice, town services and actual companions. Returning saves stay quiet; all seven test pages pass. No version or cache bump; see docs/realmbound-onboarding.md.

- Diamond Career v0.2.0, first month (2026-10-08): a second contract with explicit pay/opportunity tradeoffs, 18 possible professional games across 30 calendar days, Iona's recorded coaching notes and a personal month recap. Old payment IDs and possessions persist; all seven test pages pass (83 Diamond checks). No version/cache bump; docs/diamond-career-first-month.md.

- Diamond Career (2026-10-08): a new first-payday prototype with an original evening ballpark, two batting styles, six development games, visible call-up targets, two contracts, calendar salary and lasting home/garage purchases. Shared saves, settings, sound, feedback and launcher integration; tests/diamond.html and all six existing test pages pass. See docs/diamond-career-first-payday.md.
- Research (2026-10-08): preserved Gemini's Starfall report with a review against the current rules; archived answered Wildbond/Godot/Realmbound/Starfall prompts. docs/research/gemini-prompts.md now lists only unanswered Diamond Career, Otherworld, arcade and optional Primordial briefs, revised for current owner decisions and neutral playtests. No gameplay changes.

- **Wildbond v1.6.1 (2026-10-08)** — **A fairer first battle.** Wren always picks the partner whose element beats yours,
  and every starter knew its element move from level 1, so the first battle was lost fast: measured over 100 battles
  each with sensible moves, Cindercub won only 5. Starters now learn their element move (Ember Snap, Bubble Jet, Vine
  Lash) at level 5: your partner arrives knowing it, Wren's level-4 partner learns it a little later. Now Cindercub wins
  97 of 100, Ripplet 78, Mosshog 100, and battles last a turn or two longer. Measured with the Godot trial's copy of the
  rules (`wildbond-godot/tests/battle_odds.gd`), which gives the browser's exact numbers.
- **Otherworld v0.1.0 (2026-10-08), a new game** — Your old life ends. In **the Between**, a starlit library of lives,
  the Archivist lets you choose your next world (Asterhold now; Hearthmere and the Ashen Throne are still being
  woven) and one gift, each a strength with a cost. Live a life in **Asterhold**: wake in a hay cart, touch the guild
  crystal and watch your **status window** appear, meet Mira, and make three choices that branch toward a beast tide,
  with eight endings (hopeful, bittersweet, strange, and a couple of deaths). Your soul keeps memories that open new
  choices in your next life. Playable from the homepage (a portal at the end of the road). Arcade v1.4.0.
- Realmbound (2026-10-07): documented the first-ten-minutes browser audit and onboarding brief; the guide explains immediate Focus fallback and manual quest rewards. No gameplay changes.

- Realmbound (2026-10-07): a lore-first field guide, first fifteen minutes, systems, earned addons and tips, with late discoveries folded away. [Read the booklet](guides/realmbound.html); reference tables follow current game data.

- Wildbond (2026-10-07): cosmetic Gleaming colours, tiny/huge sizes and individual markings, with inherited egg looks and seen/bonded Wilddex notes. Old creatures stay ordinary; stats are unchanged. Design and checks.

- **Wildbond v1.5.2, Realmbound v1.0.3 (2026-10-07)** — Wildbond: a day (and the ranch day) now lasts an hour
  instead of five minutes; autopilot and Auto-explore are switched off for now; the late areas' levels are smoothed
  so Wardens sit within your level cap (ChatGPT's launch balance). Realmbound: levels 40-60 in the last three zones
  now take about 20 hours as designed (they took about 10; ChatGPT's launch balance).
- **Wildbond v1.5.1 (2026-10-07)** — Battle results wait for you to press Continue (and a loss says what happens
  next); your tamer wears a red shirt and blue cap so you can find them; the view starts close; the faded start is
  softer; the Ranch only appears once a creature has bonded with you, breeding after the first badge, and challenge
  pennants only on a challenge journey. The bigger redesign Evan asked for (all game world) is planned in
  docs/wildbond-immersive.md.
- **Realmbound (2026-10-07):** launch pacing audit across five classes and three journeys; late-zone XP aligned with the 40–60 budget, reproducible browser simulations and 23 save/bonus regressions. Details: [audit](docs/realmbound-launch-balance.md).

- Wildbond (2026-10-07): smoother Stillreed entry and late Wardens within incoming badge caps; a reproducible full-run pacing audit across three journeys and four challenges, with failed challenge attempts recorded separately. Measurements.


- **Wildbond v1.5.0 (2026-10-07)** — From Evan's second play: **turn-based battles** for new journeys (the battle
  pauses on your creature's turn and you pick its move, each described in plain words; the real-time style is in
  Settings), **no autopilot until your first badge** (it used to take over from the first second), a new journey
  starts **in faded colour** instead of four greens (the Thorn Badge brings full colour back), **no menu buttons that
  skip the world** (walk to the inn, the shop, the Warden and the road; riding to visited places is earned with the
  third badge), and creature cards that say what a creature is good at (Tank, Bruiser, Caster...) and what every
  stat and move does.
- **Wildbond v1.4.0 (2026-10-07)** — **A clearer start** (from Evan's first play): tap a partner to see its Wilddex
  page (stats, moves, strengths), choose a story name, roll a random one or type your own, then press **Begin**.
  Challenge modes now unlock once you've been Champion. After the first battle Maren explains where your creatures
  live and hands you her **Wilddex**, with a goal: over a hundred kinds to find. Two of her opening lines that a typo
  had hidden are back. Plan for the rest of the opening: docs/wildbond-opening.md.
- **2026-10-07** — **Easier on phones.** Every button, tab and menu in every game is now big enough to tap
  comfortably on a phone or touch screen (desktop is unchanged), and phones open the homepage on the road style.
- **Arcade v1.3.0 (2026-10-07)** — **The road**, a third homepage style: walk your character (with a partner creature
  trotting behind) along a road through the arcade's world, from Primordial's tide pool past Larkhaven, Thornvale and
  the Starfall gate to the building sites of the games still being designed. Arrow keys, or tap a place to walk there
  and go in. New games simply extend the road. The vote now asks which of the three you like best.
- **Arcade v1.2.0 (2026-10-07)** — **The homepage is a place now, in two styles you can vote on.** *The living world*
  is one landscape on your real clock where each game is somewhere you can go: Primordial's tide pool, Larkhaven,
  Thornvale's walls and the Starfall gate (stars and lit windows at night). *The arcade hall* is a cozy room of
  cabinets playing each game's cover; walk along and step up to play. Switch between them and vote for your
  favourite. Votes are a new shared feature any game can use (docs/VOTES.md).
- **2026-10-07** — **A Settings panel in every game** (the ⚙ button in the header): sound, graphics quality, Wildbond's
  view distance, and two choices that follow you across the whole arcade: **text size** (Normal, Large, Larger) and
  **motion** (follow your device, Reduced, or Full).
- **2026-10-07** — **Your saves are safer in every game.** Each game now keeps automatic backups (a recent one every
  10 minutes and one a day for three days); if a save is ever damaged, the game quietly loads the newest backup
  instead of starting over. A new **Your save** box (Wildbond's Journal, Realmbound's Journal, Starfall's Ledger)
  downloads your save as a file, loads a save file (for moving devices) and restores any backup.
- **Realmbound (2026-10-07)** — Reviewed Rootrot and Heartwood's normal and Heroic loot against Sanctum and Foundry; added browser checks through Heroic 30 and a high-tier boundary. Existing balance and rewards are retained.

- **Realmbound v1.0.2 (2026-10-07)** — **Every zone has its own light.** Sunsets are warm and golden instead of a grey
  wash (the night now falls after the sun sets, not before), each zone has its own night (violet desert, ember-red
  ridge, murky teal marsh, olive forest, amber Crown's Heart...), and light bounces off each zone's ground.
- **2026-10-07** — **Offline play always stays up to date.** The installable arcade now loads the newest version
  whenever you're online and uses its saved copy only without internet (or on a very slow connection), so updates
  never get stuck. The homepage header now has What to try, Credits and Install together.
- **Wildbond v1.3.0 (2026-10-07)** — **The Lighthouse Spire:** Champions climb themed trainer floors from level 75 to 100, rest every five floors, and keep a best-floor record. Coins and lures each floor; once-only ten-floor milestones give Lantern seed, titles and rare ranch eggs. Auto earns less and waits at rest choices. All five league trainers offer one rematch per ranch day. Existing badge caps and saves stay intact.
- **Wildbond v1.3.1 (2026-10-07)** — **Saltmarsh Coast lighting:** lower, thinner sea mist, blue-and-sand bounce light, gentler shafts and a softer colour grade in the lit art eras. Paths stay clearer in mist; other areas keep their original lighting.

- **2026-10-07** — **Wildbond: see more of the world.** A new **View** button (or the V key) switches between Close,
  Wide and Far, so a big monitor shows more of the map instead of bigger tiles; desktops and ultrawides start on Wide,
  phones on Close. Works in every art style. Also: arrow keys inside the Feedback menu no longer walk your tamer.
- **Wildbond v1.2.0 (2026-10-07)** — **The Returning Light League**, the story finale after all eight badges: Wren at the gate, four themed courts with healing rests, Champion Avenne, and a homecoming with Wren, Maren, Isolde and the guardians. Earn the Champion title and record the fully restored colour in the Journal. Cleared courts survive losses and reloads for the current ranch day; leaving ends the attempt. Post-game adventures remain future work.
- **Wildbond v1.1.1 (2026-10-07)** — **Stillreed ferry landing:** visible raised board crossings, a moored reed-green skiff and a landing sign in every art era. The jetty is walkable, the boat stays moored, and existing routes, trainers and saves keep working. W7 town interiors remain to do.

- **Realmbound v1.0.1 (2026-10-07)** — **Frostmere winter light:** low snow haze on the road and in its walkable hubs, cooler reflected light and clearer blue mountain layers. Warm night fires and windows remain visible; dawn, weather and the shared day/night shadows still shape the scene.
- **Arcade v1.0.1 (2026-10-07)** — **What to try (F4):** the homepage links to short version-stamped playtest routes for Wildbond and Realmbound, with optional prototype checks and feedback links. New players and existing saves have separate starting points. See [playtest notes](playtest.html) and [maintainer guide](docs/playtesting.md).
- **Arcade v1.0.1 (2026-10-07)** — A Credits page linked from the hub thanks the contributors and lists the ten font families and three.js used by the arcade. CREDITS.md records sources and usage; full third-party notices are included under licenses/. The page works without JavaScript.
- **Arcade v1.1.0 (2026-10-07)** — **Install and offline play (L5):** the hub prepares all four games for offline use and offers installation when supported. Updates wait for open arcade tabs to close; saves stay in the browser. External fonts fall back locally, and offline Wildbond uses HD-2D when three.js is unavailable. See [offline guide](docs/offline.md) and [browser checks](tests/offline.html).

- **2026-10-10** — **Save doctor** in the Studio: pick a game to see its save at a glance (heroes, team, badges, coins),
  a health check that spots broken values (an empty level, negative coins, a missing current hero) with a one-click
  fix, and every field in plain words, searchable and editable. Nothing is written until you press Save, and the old
  save is backed up first.
- **2026-10-10** — **Readable on big screens.** On desktops and ultrawides, the panels, text and buttons now grow
  with the screen (about 1.1x on a 1920 desktop, 1.3x on a 3440x1440 ultrawide), so nothing is tiny next to the big
  scene. The scenes themselves stay sharp and taps still land exactly where you click.
- **2026-10-10** — **Big screens.** On desktops and ultrawides (like Evan's 3440x1440) every game now uses the space:
  the scene takes most of the width and becomes a cinematic 21:9 view on ultrawides (more of the world when you walk,
  more of each zone in Realmbound), the panels sit beside it, and the homepage shows bigger covers. Phones and laptops
  are unchanged. Also merged: Wildbond's eighth area, **Farwatch** (ChatGPT): Warden Rysa, the Horizon Badge (cap 75),
  the guardian Watchlight, and Wren's last rematch before the league (Wildbond v1.1.0).
- **Wildbond v1.1.0 (2026-10-07)** — **Farwatch Reach**, the eighth and final pre-league area (66–72): nine species, a coastal harbor map, two route trainers, Wren's shared-notes rematch, Watchlight, and Warden Rysa's Horizon Badge (cap 75 with eight badges). Original music, fog weather and a coastal battle backdrop. The league follows in W2.

- **2026-10-10** — **The Studio** (`studio.html`, not linked anywhere so players never see it; bookmark it): Evan's game-master tools. Turn on GM mode
  and every game gets a GM panel (Ctrl+Shift+G): give gold, coins, items and creatures, set levels and badges, teleport,
  change the time of day and the weather, heal, grant the Hollow Key, add supplies and guild experience, reset raid
  lockouts. Saves are backed up automatically before the first change, every action is logged, and the Studio can
  back up, download, import and restore saves.
- **v1.0.0 (2026-10-10)** — **Version numbers and a Feedback button in every game** (built by Jules, Google's coding
  agent, its first contribution). Each game and the homepage shows its version, and a Feedback button opens "Share
  feedback", "Report a bug" or "Suggest an idea", with the game, version and where you are already filled in.
- **2026-10-09 (evening)** — **Light and shadow, inspired by WoW: Forever.** A new shared light engine: the sun and
  moon cross the sky with each game's clock, and every hero, creature, tree, lamp post and building casts its own
  silhouette as a shadow that swings and stretches through the day (long and golden at dawn and dusk, faint under the
  moon, and away from torches and lit doors at night). Shadows carry colour from the sky and ground instead of flat
  black. Each zone and area has its own fog you move through (thick in the Fens, golden in the Hollow Crown, smoky on
  Ashen Ridge, cloud in Cloudglass Pass) with light scattering through it, low sun throws light shafts, the colour of
  the hour grades every scene, and bright lights bloom softly. Realmbound's header has a Graphics High/Low button.
  Also new: `docs/PROJECTS.md`, the master list of everything planned, and `docs/CREATIVE.md`, the ground rules.
- **2026-10-07** — Wildbond area 7: Sunthread Commons (62–68), reached from Hollowecho Hills with the Echo Badge.
  Nine new species, Clovercolt evolving into Bloomcourser at 64, Wren's gathering rematch, Meadowmantle guarding
  the nursery, and Warden Halen's Loom Badge (cap 70). Winding meadow paths, a meeting hall, two route trainers,
  three supplies and Pell visiting the gathering; clear mornings and sudden rain, an original zone tune, and
  meadow hills with drifting leaves behind battles.

- **2026-10-09 (later)** — **Realmbound's hubs get their own character.** Wildclan hubs are now camps: hide tents
  around a great firepit with real flames and smoke, torches, a palisade and a painted totem (the Longhouse, Forge,
  Guild lodge and Corral). Thornvale's inn is the Abbey, with a bell tower. **You can walk into your guild hall:** a
  long room with a red rug, long tables, banners, candles and a roaring hearth, where your guild adventurers gather;
  talk to them for their mood, give them their favor right there, and use the chest and jobs board. Wildbond's walking
  now runs on the same shared engine as Realmbound's towns.
- **2026-10-07** — Realmbound guild raids can draw adventurers from all your heroes, at their owners' levels.
  Gathering pays and stops their jobs; raiders stay reserved across hero switches and reloads, then are free
  when the run ends. Friendship and memories stay with the original companion. Existing raid gates and balance remain.

- **2026-10-09 (late night)** — **Realmbound's towns are places now.** Arriving in town, the scene turns into the hub,
  seen in HD-2D like Wildbond: walk around with the arrow keys or WASD or by tapping, and talk with Enter. The Inn
  heals everyone, the Smithy buys your junk and repairs, the Trainer, the Stable and the **Guild hall** open their
  tabs, the quest giver offers the next quest in a scene, Pip lights the lamps at night, and now and then Pell the
  peddler and his mule Brisket come through selling healing potions. Windows and lamps glow at night, and the town
  gets the zone's weather. On Auto your hero strolls to the smithy and out of the gate. This runs on a new shared
  world kit, and Wildbond's HD-2D view now draws through the same engine.
- 2026-10-07: Wildbond Hollowecho Hills (58–64): nine species, Wren's listening rematch, Undertone and Warden Senna's Echo Badge (cap 65), a winding map beyond Stillreed with two trainers, mist and an original tune.
- 2026-10-07: Wildbond's Journal shows current weather and the next two periods for unlocked routes after the Tide Badge, with notes on which creatures favor each condition.
- 2026-10-07: Wildbond battles in 16-bit and later styles keep their region's scenery, weather and night: woods, coast water, highland stone, cloud peaks and basin reeds. Combat and earlier art styles are unchanged.
- 2026-10-07: Wildbond challenge titles now display four original pennants in the Ranch tab. Existing earned titles work immediately; these decorations give no stat bonuses.
- 2026-10-07: Quiet rain sound follows the weather in Wildbond and Realmbound through the shared sound engine. Off by default; fades between conditions and stops on hidden pages or sound off. Shared sound checks: tests/sound.html.
- 2026-10-07: Realmbound guild adventurers can ask a first supply favor in their own voice. Help in town from the shared bank for mood, friendship and guild XP; each favor is recorded once, even after dismissal and re-invitation.

- **2026-10-07** — Wildbond area 5: Stillreed Basin (52–60), beyond Cloudglass Pass. Nine new species include
  Reedlet's evolution into Ferrycrest and the guardian Stillwake. Wren helps free a ferry rope before the rematch;
  ferryman Warden Olan awards the Reed Badge, raising the existing cap to 60. Walk the reed banks, board crossings
  and orchard, meet two route trainers, find three supplies, and hear an original basin tune between rain showers.

- **2026-10-09 (late)** — **Realmbound: found a guild.** At level 40, in town, buy a charter (5 gold) and gather five
  signatures from your other characters and companions who are your Friends. One guild for your whole account: every
  character is a member and you can invite the adventurers you trust. Adventurers have a **mood**: group with them,
  give them loot and clear dungeons together and they're happy (and work faster); leave them benched too long and
  they'll tell you, then leave. Members can work the jobs board, including the new **Guard duty**. The guild levels up
  from quests, dungeon clears, raid bosses and guard duty: up to +10% experience for every character and six job slots.
  The Supplies tab is now the **Guild** tab.
- **2026-10-09 (late)** — Wildbond's opening now explains its faded green look: the world lost its colour long ago,
  and it comes back with the first badge. (Evan saw green sprites on a fresh start and took it for a bug.)
- **2026-10-09 (night)** — Realmbound's quest log now tells you when an attunement quest is waiting: "will offer this
  once you have cleared the Silent Barrows and Rootrot Hollow". The raid was re-tested at the new level cap of 60.
- **2026-10-09 (evening)** — **The worlds come alive** (a new shared ambience system, inspired by a living pixel-art
  scene Evan saw). **Realmbound:** every zone has its own sky and distant scenery that scrolls past as you travel
  and sways in the wind (Thornvale's oaks, Redsand's mesas, dead trees and reeds in the Fens, glowing volcanic peaks
  on Ashen Ridge, snowy peaks and pines in Frostmere, standing stones in the Barrowfields, giant canopy trees in the
  Hollow Crown); weather that changes every few minutes, including **thunderstorms with lightning and thunder**,
  blizzards, fog, dust and ashfall; birds, bats at dusk, fireflies, grave-wisps, spores and a distant drake; a day and
  night every 24 minutes with stars, the moon and the aurora over Frostmere; a campfire when you rest, the inn's
  windows glowing at night, flickering torches in dungeons and braziers in the Hollow Throne. **Wildbond:** rain
  with splashes and thunderstorms, embers over Emberfall, glittering cloud in Cloudglass Pass, fireflies at night and
  real pools of light around you and at every door in town. **Starfall Guild:** living torches and a window on the
  night sky where a star falls now and then.
- **2026-10-07** — Realmbound: the Crown's Heart (T23) extends the journey from 52 to the level-60 cap.
  Heartwatch Camp, six ordinary threats, Aurethyn the legendary tameable drake, fourteen voiced quests and the
  Heartwood Vault (56+) lead to the Hollow Key. Its final three quests require clears of the Silent Barrows and
  Rootrot Hollow; completing the last unlocks the existing Hollow Throne raid. Includes original zone music and
  measured Focus pacing. Locked attunement quests remain hidden in the log pending a separate UI change.

- **2026-10-09 (later)** — **Realmbound's first raid: The Hollow Throne.** Ten people: you plus nine from your
  companions and your own other characters (two tanks and two healers at least). Four bosses, each with one thing to
  watch for: the Bark Warden shreds its tank (call **Swap!**), the Ashwing Brood hatches adds (**Adds!**), the
  Rootbound Choir sings two songs (**Spread!** or **Stack!**), and Seraveth does all three before an enrage. Before
  each boss you pick a plan; during the fight you make the calls (buttons or S, A, Q, W). Auto makes calls too, badly
  at first but better after each wipe, and reliably once you've cleared it (Raid Leader). Bosses stay dead for 3 days.
  Epic loot and a five-piece set for your class with set bonuses. It opens with the Hollow Key from the Crown's Heart.
- **2026-10-09** — **Realmbound: a third talent tree for every class** (Warrior Fury, Rogue Subtlety, Mage Arcane,
  Priest Discipline, Hunter Survival), each with new abilities (Bloodthirst, Death Wish, Shadow Dance, Arcane
  Missiles, Penance, Pain Suppression, Explosive Shot...) and talents that change how you play: a wider Finishing Blow
  window, repeat Backstabs, Smites that heal your party, stings that make your next shot instant. Everyone gets one
  more free talent reset. **The jobs board grew:** Herbalism (herbs brew healing potions, drunk automatically below
  30% health) and Questing (a benched hero slowly earns their own XP and gold). **Starfall Guild has sound now**
  (ChatGPT, T26): its own town, delve and boss music on the arcade's shared sound system.
- **2026-10-07** — Starfall Guild sound (T26): original town, delve and boss music through the shared sound engine,
  plus effects for recruiting, leveling, purchases, relics, boss victories, wipes and seasons. Sound starts off;
  the header cycles effects and music on, and saves the choice. Catch-up and automated actions cannot flood cues.

- **2026-10-08 (night, later)** — **Realmbound: your other characters can work for you now.** A new **Supplies** tab
  holds a supply bank shared by all your characters and a jobs board: any hero you aren't playing can go Mining (3 at
  a time; higher levels mine faster), and their ore arrives even while you're away, up to 8 hours, with one report
  when you come back. Ore makes **repair kits** that mend all your gear anywhere, and Auto uses a kit instead of
  walking back to town. Each hero keeps their own bags. Built on a new shared roster system the guild will use next.
- **2026-10-07** — Realmbound: The Hollow Crown's Outer Wood (T22) extends the journey to level 52.
  Both factions share Thornmantle Camp, twelve voiced quests follow the empty throne and Ashwing claim,
  Veskareth is a legendary tameable drake, and Rootrot Hollow opens at 49 with four packs and three bosses.
  Old level-45 saves resume earning XP. Seraveth and the Crown's Heart remain ahead.

- **2026-10-08 (night)** — One sound system for the whole arcade (`shared/sound.js`). **Realmbound has sound now**
  (off by default; the header button cycles off / effects / effects + music): its own tune for every zone, from
  Thornvale's flute to the Barrowfields' lament, plus dungeon, boss and spirit-walk music, and effects for levels,
  quests, tames, rare drops, warnings, dodges, deaths and dungeon clears. Quest givers each have their own voice.
  **Wildbond sounds better too:** drums on the Warden, battle, trainer and legend themes, a light echo, and music
  that crossfades between places instead of cutting.
- **2026-10-08 (late)** — One scene system for the whole arcade (`shared/dialogue.js`): pixel portraits that blink, talk
  and show moods, more faces (braids, hoods, beards, pointed ears, tusks), and choices at the end of a scene. Wildbond's
  scenes now use it. **Realmbound's quest givers now speak in portrait scenes:** accept a quest by hand to hear the
  request and choose Accept or Not now; turn one in to hear their thanks. Every giver gets their own face, the same
  every time, drawn from their faction's peoples. QuestHelper and Auto skip the scenes.

- **2026-10-08 (night, ChatGPT)** — Starfall Guild is split into small classic scripts and its unchanged stylesheet (T25).
  Wildbond has 76 new browser checks for its newer systems (T24).
  Adds a browser check page for old saves, recruiting, combat, town purchases and seasons; gameplay and saves are unchanged.

- **2026-10-08 (night, later)** — Decisions from the research brief (`docs/research/decisions.md`). Wildbond: the main
  story will end near level 70, so badge caps now rise 10 a badge for the first four and 5 after (55, 60, 65, 70, then
  75 with all eight); nothing changes for the four badges that exist today.
  Realmbound: kill experience is now shared by the group with classic bonuses (questing with four companions is
  about 1.3× faster than solo instead of 5×), and every hero has a journey length (Breezy, Classic, Long Road) chosen
  at creation and changeable in the Journal.

- **2026-10-08 (night)** — Realmbound: the Silent Barrows' bosses now breathe **Grave Chill** (T1-B), a cold that
  stacks on your whole party and hurts every second until someone heals it off, so a healer really matters there.
  Measured how long levels 40-45 take (2¼-3½ hours of active play solo; Auto is slower for every class).

- **2026-10-08 (evening)** — Realmbound item names now progress through eight tiers (T21, ChatGPT): the original level 1–20 names,
  then new names for 21–30, 31–40, 41–50 and 51–60 across every armor material, weapon, off-hand and trinket.
  Adds ten dungeon-flavored rare-item prefixes. Existing saved items keep their names; item statistics are unchanged.

- **2026-10-08 (later)** — Wildbond area 4, Cloudglass Pass (T17): a rope gate north of Emberfall opens with the
  Ember Badge onto a misty mountain pass. Seven new wild creatures (Mistfinch evolves into Cloudharrier), the guardian
  Lanterncrest, trainers Ilka and Teodor, a Wren rematch, and Warden Vessa, whose Beacon Badge raises the cap to 55.
  Pip now notices when the Tide Badge brings light and depth back. Promo page and hub updated to four Wardens.

- **2026-10-08** — Merged ChatGPT's Realmbound chapter (T20): the Barrowfields beyond the winter road, twelve voiced
  quests about the Wayfolk and their road-stones, Paleweft the Lamp-Eater, and a third dungeon, The Silent Barrows,
  ending with the Last Wayward. The level cap is 45. Talents, part 1 (T1-A): every class gets a second tree
  (Warrior Protection, Rogue Combat, Mage Frost, Priest Holy, Hunter Marksmanship) and each tree grows to 25 ranks
  plus a capstone ability that needs 25 points in it, so you can only ever have one. Points no longer go to waste
  after level 31. Your role in dungeons follows your build: a Protection warrior tanks, a Holy priest heals. New
  talent abilities appear on your bar when you learn them. Resetting talents is free below 40 and once for
  everyone with this update, then costs a little gold.

- **2026-10-07** — Realmbound Frostmere II (T20): The Barrowfields extends the journey to level 45 with twelve
  voiced quests, grave-cold beasts and restless Wayfolk wardens, and Paleweft, a legendary tameable spider.
  The Silent Barrows opens at level 42: four packs and three bosses ending with the Last Wayward, plus existing
  Heroic tiers. Old level-40 heroes can resume earning XP. Grave Chill and pacing measurement follow in T1-B.

- **2026-10-07 (night, later)** — Realmbound plan for levels 40-60, the guild and raids (T1): docs/realmbound-40-60.md.
  Three chapters (the Barrowfields and the Silent Barrows, then the Hollow Crown in two parts), second and third
  talent trees with roles that follow your build, item names for every level band, a guild that is your whole
  account, and a first 10-person raid, The Hollow Throne.

- **2026-10-07 (night)** — Merged ChatGPT's promo pages (T19): promo.html is up to date for Realmbound (levels 1-40,
  Frostmere), and promo-wildbond.html introduces Wildbond to friends; the hub links both.

- **2026-10-07 (evening)** — Wildbond challenges and rematches (T11b). Starting a new journey you can switch on
  challenge modes, alone or mixed: **Nuzlocke** (a creature that faints goes home to the wild, and only the first
  creature you meet in each area can be caught), **Randomizer** (wild creatures shuffled between the areas),
  **Solo Run** (just you and your first partner) and **Hardcore** (smarter opponents, no Rally). Collect every badge
  with a mode on to earn its title. Beaten Wardens now take a rematch once a day, and Wren hangs around Larkhaven
  wanting one too: each tier is tougher, scales to your team and pays better. Each area has three mastery stars
  (Journal): fill its Wilddex, beat its Warden's tier 3, and find every item and beat every trainer.

- **2026-10-07 (later)** — Merged ChatGPT's Wildbond music (T18): original tunes for Larkhaven, Emberfall, Cloudglass,
  Warden battles, night and rain, chosen by where you are and what the sky is doing; voices for the newer characters.

- **2026-10-07** — Wildbond eras, part 3 (T13): the Ember Badge makes the world solid. In the new Diorama style
  every place is a little 3D model, like a carved table-top scene: houses are blocks with red roofs, trees and rocks
  stand up, and you, the townsfolk and every creature are your pixel art pushed out into chunky 3D blocks. Drag the
  scene to turn the camera all the way around, scroll to zoom; the arrow keys follow the camera. Toren also lets you
  ride your lead creature (press R or the Ride button) for a much faster trip. Battles use the HD-2D look.

- **2026-10-07 (early)** — Merged ChatGPT's Wildbond lore bible (T14, docs/lore/wildbond.md). Wildbond eras, part 2
  (T13): the Tide Badge brings light and depth back to the world in a scene on the beach, and the new HD-2D style
  shows the same places through a tilted camera: trees, people and creatures stand up out of the ground, the
  distance fades into haze and goes soft, and warm light falls across everything. Weather arrives too (rain on the
  coast and in the woods, mist, falling ash in the highlands), and it changes which creatures come out. Wild
  creatures now show themselves in the tall grass: walk into one to battle it (they're a little more often rare).

- **2026-10-06 (night, part 4)** — Wildbond eras, part 1 (T13): a new journey now begins in a faded world, four
  shades of green like an old handheld (the Pocket style). Earning the Thorn Badge brings the color back in a short
  scene, unlocks the Pixel and 16-bit styles, and Isolde gives you Warden's boots (hold Shift to run, or tap somewhere
  far away). A day/night clock arrives too: dusk and night darken the 16-bit world, and Shade creatures come out more
  at night. Maren, Pip and Old Tobin each have something to say about the color. Existing saves keep their style
  and can try Pocket from the Journal.

- **2026-10-06 (night, part 3)** — Merged ChatGPT's Wildbond browser checks (T16): open
  http://localhost:8765/tests/wildbond.html (via serve.ps1) and click Run checks; 314 checks of maps, story data,
  walking, gates, level caps, Wardens, old saves, the inn and the shop. Your save is backed up and restored.

- **2026-10-06 (night, part 2)** — Wildbond walkable world, part 2 (T7b): six tamers now wait along the routes
  (two per area). Walk into the line they're watching and they spot you ("!") and come over for a battle; beat them
  once and they'll chat instead. Pouches of coins, lures and ranch food lie around each area, signposts tell you
  where roads lead, and your lead creature now trots along behind you. Fixed a rare crash when a charged-up attack
  landed after your whole team had fainted.

- **2026-10-06 (later still)** — Merged ChatGPT's Emberfall Warden (T15): Warden Toren waits above the highland
  springs and tests your patience; beating him earns the Ember Badge and raises the level cap to 45.

- **2026-10-06 (late night)** — Wildbond walkable world, part 1 (T7b): Larkhaven, Thornwood, the Saltmarsh Coast and
  the Emberfall Highlands are now places you walk around, top-down, with the arrow keys/WASD or by tapping where to go.
  Wild creatures hide in the tall grass. Walk into the inn to rest, the shop for lures and Maren's barn for your
  ranch, whose creatures now roam the paddock. Wardens stand by their gates (a "!" means they're ready for you) and
  townsfolk have things to say. Gates stay shut until you've earned the badge. Auto-explore walks the grass for you.
  Works in both art styles.

- **2026-10-06 (night)** — Wildbond pacing overhaul (T11): levels now go to 100 and the journey is much longer. You pick
  a journey length with your starter (Breezy: first badge in about an hour; Classic: about two to three hours; Long
  Road: less XP and rarer finds) and can change it at the Larkhaven inn in the Journal. Badges set a level cap (15,
  then +10 per badge) as a soft cap, hard cap or off; an optional XP share teaches ranch creatures from your battles.
  Auto-explore earns a little less XP than playing yourself. New: Warden Nerys of the Saltmarsh and the Tide Badge,
  which opens the Emberfall Highlands. Saltmarsh (12-22) and Emberfall (22-32) were rescaled to fit.

- **2026-10-06 (evening)** — Merged ChatGPT's Realmbound **Frostmere: The Winter Road** (PR #7): a snowbound zone
  for levels 30-40 with Lanternrest Lodge and Whitebough Hearth, ten quests, ice trolls, three new tameable beasts
  and Hushfang, a legendary wolf elite; the level cap is now 40. Merged ChatGPT's research and staged plans for every
  game, including a broader sports direction (PR #8, docs/plans/).

- **2026-10-08 (night, later)** — Merged ChatGPT's Realmbound lore pass (PR #6): every zone has a lore paragraph (shown on its
  own line under the zone name) and every quest giver now says something when you turn a quest in. Lore bible in
  docs/lore/realmbound.md. Merged Wildbond Emberfall Highlands (PR #5). Added CLAUDE.md so any Claude session on any
  computer starts with the project's rules and current status.
- **2026-10-08 (night)** — Wildbond feels like a real game, part 1: story scenes with character portraits (Keeper Maren,
  Wren, Warden Isolde) and typewriter dialogue for every beat, from the opening cart ride to Breakwatermane; battle
  animation (teams slide in, lunges, flinches, element sparks, crit shake, fainting); chiptune sound effects and music
  for each area and battle type, made live in the browser (header button, off by default). Saltmarsh story beats.
  Legendaries you knock out now slip away and return instead of vanishing.
- **2026-10-08 (later)** — Wildbond part 2: ranch days every 5 minutes (also while away) with daily food and
  training plans, fatigue, injuries and mood; breeding barn with inherited genes, pedigree and three hidden hybrids
  (Lynxhound, Drakelet, Bramblestag); biome travel. Merged ChatGPT's 16-bit art era (PR #3).

- **2026-10-08** — Wildbond part 1 (early access): shared creature module, three starters with evolutions, rival Wren,
  Thornwood with 10 wild species, lure-and-calm capture, 3v3 auto battles with commands (Focus, Guard, Rally),
  telegraphed attacks, Elderhorn, the Thornwood Warden and the Thorn Badge, Wilddex, art-era system. Merged
  ChatGPT's Realmbound split (PR #2).

- **2026-10-07 (night)** — Hub: "Reset progress" on every game card with progress, with a confirmation step.
  Erases that game's save on this device (for Realmbound, every character).

- **2026-10-07 (evening)** — Primordial rebalance from phone playtest: breeding slowed to a fraction, milestones double at
  25/50/100/200…, first extinction at 10B (simulated ~22 min for a perfect player, ~40 real), at most 3
  mutations waiting at once. Clear "← Arcade" button in Primordial and Starfall Guild.

- **2026-10-07 (later)** — Merged ChatGPT's Ashen Ridge / level 30 / Cindervein Foundry work (PR #1) after review; 118 scenario
  checks pass. Added promo.html, a shareable pitch page for friends.

- **2026-10-06** — Realmbound: level cap 30, Ashen Ridge with two faction outposts, ten quests,
  six enemy types including the legendary Coalmaw, and the Cindervein Foundry (three bosses).
  Dungeons now keep separate Heroic unlocks; existing Sanctum saves migrate automatically.
  New bosses use Cinder Rain and Molten Rupture with the same active dodge controls.

- **2026-10-07** — Realmbound: wandering NPC adventurers with personalities and friendship, grouping,
  combo abilities, the Drowned Sanctum (3 bosses, waves, dodgeable Tidal Surge, loot sharing, infinite Heroic
  tiers), LFG Tool addon. See HANDOFF.md to continue with any tool.

- **2026-10-07** — Realmbound: mounts. Riding skills, faction mount vendors, rare reins from legendary elites,
  mounts that train as you ride them, Hunters riding their own pets. Travel between fights, to town and
  between zones is faster when mounted.

- **2026-10-06 (night)** — Realmbound: character slots (up to 8). Characters button in the top bar; each hero
  keeps their own gear, quests, pets, addons and log. Heroes you aren't playing earn rested XP while away.
  Old single-hero saves upgrade automatically.

- **2026-10-06 (evening)** — Realmbound: Hunter class and pets. Taming with wild rarity from common to
  legendary, 7 beast families, traits, bond levels that unlock Coordinated Strike and a pet that saves you,
  happiness and feeding, a 3-pet stable, PetCare addon, Beast Mastery talents. Playtested taming a common
  and a legendary elite, combat with a pet, feeding, stable swaps; other classes unaffected.

- **2026-10-06 (later)** — Realmbound v0: character creation (2 factions, 4 races, 4 classes), three zones to
  level 20, 26 quests, auto-combat with a 6-button action bar and reactive openings, Focus/Auto modes (active
  play always worth more), loot with rarities and suffixes, durability and corpse runs, town vendor, talents,
  rested XP, 5 earned addons. Playtested all four classes. Design plan in docs/realmbound-design.md. Creature
  and companion idea added to docs/ideas.md.

- **2026-10-06** — Hub and shared engine. Primordial v1 (playtested: drafts, instincts, contests,
  extinction, offline catch-up, import). Starfall Guild prototype (playtested: recruiting, leveling,
  shops, bosses and relics, staff, seasons). Fixed: drafts no longer offer mutations for locked organisms;
  Starfall heal-between-fights and crit math.

## Development checks

Serve the repository with `python -m http.server 8765` (or `serve.ps1`). With Playwright and its
Chromium browser installed, run `node tests/realmbound-smoke.cjs`. The check covers old dungeon
save migration, levels 20–30, quest chains, per-dungeon Heroic gates, save/reload, group-finder
controls and mobile layout. For a DOM-only check without Chromium, install `jsdom` in your development
environment and run `node tests/realmbound-dom.cjs`. This executes the same progression scenarios and
checks save/reload and group-finder interactions, but does not verify browser rendering or mobile layout.
The games themselves still require no dependencies or build step.

Map audit (2026-10-10): native Wildbond/Starfall access evidence and reproducible roof-routing finding in [the report](docs/research/map-scene-audit-2026-10-10.md); rendered scene review remains outstanding. No gameplay change.


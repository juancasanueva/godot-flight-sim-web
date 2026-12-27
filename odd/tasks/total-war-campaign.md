# The dynamic campaign on the website

Show the new TOTAL WAR campaign on the showcase site and bring its facts up to game commit `f29ec07` (last taken at `8e7c7ee`).
Game (never modify, never run in place): `/Users/juancasanueva/programming/godot/godot-flight-sim`. Code wins over its README. `C/` = `flight/campaign/`.

## Specs

- **S1 Campaign section.** A new section with id `campaign`, right after Missions, for the persistent war for San Francisco Bay called `TOTAL WAR`. Its main point is what makes it dynamic: the war runs by its own clock, with or without the player.
- **S2 Facts it may state** (nothing beyond these without checking the code):
  - The invasion landed overnight. You start with 2 airfields (Alameda, Oakland) and the invasion with 3 (SFO, San Carlos, Half Moon Bay). Win by taking every airfield of the invasion; lose if NAS Alameda falls (`C/theatre.gd:39-74`, `C/war.gd:427-436`).
  - Take a seat in a flight that has not left yet (not tankers or radar planes), or plan a mission: target, task, squadron, number of jets, route. Drag the points of the route to change it (`C/screen/plan.gd`).
  - Eleven tasks to fly: Combat air patrol, Fighter sweep, Escort, Suppression of air defences, Strike, Airfield attack, Close air support, Interdiction, Attack on ships, Reconnaissance, Interception (`C/roster.gd:9-11`).
  - Difficulty: Recruit, Veteran, Ace (`C/roster.gd:75-77`). Any of the 18 jets for your squadron; the Mirage 2000 flies every task except suppression of air defences (`C/roster.gd:182-190` at `bc9afbb`).
  - Air defences see less the lower you fly: the S-400 reaches 14 km and sees nothing below 90 m (`C/roster.gd:45-61`).
  - What you destroy stays destroyed until it is repaired or replaced. The war is saved after every sortie.
  - Wingmen fly with you. Land and stop, or hand the jet over with `F3` then `Enter`, and a debrief grades the sortie.
- **S3 Keys.** Map: `Space` stops and starts the clock, `2` to `5` run it at 1x, 5x, 30x, 120x. In flight: `M` war map (the flight waits), `,` sends wingmen at your target, `.` calls them back.
- **S4 Corrections in `src/data/game.ts`.** TOTAL WAR kind becomes `Campaign`; its brief becomes `One long war for San Francisco Bay, with or without you. Take a seat in a flight, or plan a mission of your own.` Chaff also works in TOTAL WAR; check every other line the campaign makes wrong, including `M` and flares.
- **S5 Credits.** Add Barlow Condensed (The Barlow Project Authors, SIL OFL 1.1, https://github.com/jpt/barlow) and IBM Plex Mono (IBM Corp., SIL OFL 1.1, https://github.com/IBM/plex), both for the campaign map. Widen the use of ambientCG (campaign vehicles and installations) and of the terrain and OpenStreetMap entries (campaign map).
- **S6 Footage.** Two seamless clips `public/film/clips/<id>.mp4` with stills `src/assets/shots/<id>.jpg`: `campaign` (the war map with the clock running: front, flights and missile rings moving) and `sortie` (a low attack on a ground target, enemy vehicles or air defence and an explosion visible). Two stills only: `campaign-plan` (planning a mission, with its route) and `campaign-debrief` (a graded debrief). Same size, encoding and naming approach as the existing clips. Text of the game's pages must be readable.
- **S7 Site behaviour.** Existing visual identity, reduced motion (stills, videos paused by choice), no-JS, keyboard use, no sideways overflow from 320 px up. The map must not be cropped so far on phones that it stops making sense. No download link is invented.
- **S8 Docs.** README and the header of `game.ts` name commit `f29ec07`; README lists the new section and the new shots.

## Tasks

- [x] T1 Record and encode the footage: S6. Route: worker. Commit: 689aaed
- [x] T2 Section, corrections, credits, docs: S1-S5, S7, S8. Route: worker. Commit: 3abb11a
- [x] T3 Put both together, check facts and look at it in a browser at desktop and phone sizes: S1-S8. Route: inline. Commit: 3abb11a

## Log

- L1 (user, verbatim): "The game now has a dynamic campain... add it to the web page"
- L2: Read-only inventory of `8e7c7ee..f29ec07` done. The other five missions are unchanged. Commits stay on `feat/total-war-campaign`; `main` deploys the live site, so publishing is the user's decision.
- L3: The game calls the airfield `Oakland International`; `Oakland` alone is another place on its map (`C/theatre.gd:68-72`). The page uses the full name.
- L4: The map, plan and debrief stay whole on phones, where their words are small, so each has a link to the full picture.
- L5: Checked on the built site at 1440, 820, 390 and 320 px, with reduced motion and without scripts: no sideways overflow, no console errors, clips play or stay still as they should. `pnpm check` 0 errors.
- L6: The shots depend on the war of seed 7 playing out the same. After a change to the campaign rules, look at the pictures again.
- L7: Published to `main` at `b1ed0df` with the user's approval, then verified independently: S1-S8 pass. Two lines of S2 and S4 were imprecise and are corrected: lost vehicles, batteries and aircraft are replaced over time, not only repaired (`C/war.gd:362-383`, `C/land.gd` `refit`), and support flights and flights already out have no seats (`C/screen/facts.gd:53-56`).
- L8 (user, verbatim): "the Mirage 2000 now has weapons, so I total war it can be used for any type of missions. Change that in the page"
- L9: Game commits `f29ec07..bc9afbb` arm the Mirage 2000. It still cannot fly suppression of air defences (skill 0 on radars, held by the game's `tests/campaign_air.gd`), so the page names that exception. The dogfight line about an unarmed Mirage is gone, and its two weapon models are credited.
- L10 (user, verbatim): "I have updated the repo. and yes, redo the Mirage 200 hangar with weapons"
- L11: The Mirage 2000 hangar turn is filmed again at game commit `bc9afbb` (36 frames, `spin-mirage`) and shows the jet with the game's default load. No other jet's pictures changed.
- L12 (user, verbatim): "this is not correct in the page "The Mirage 2000 has no missile against radars, so it flies every task except suppression of air defences." change it"
- L13: The line now says what the Mirage carries. The page no longer names suppression of air defences as its exception, and does not claim that it flies all eleven tasks: at `bc9afbb` the game still gives it 0 on that task (`flight/campaign/roster.gd:23`, `tests/campaign_air.gd:99`).

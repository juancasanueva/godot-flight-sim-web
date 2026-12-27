# New game features on the website

Bring the showcase site up to game commit `8e7c7ee` (facts were last taken at `f042953`).
Game (never modify, never run in place): `/Users/juancasanueva/programming/godot/godot-flight-sim`. Code wins over its README.

## Specs

- **S1 Missions.** Add the sixth mission after TOTAL WAR: name `Dogfight`, kind `Air combat`, brief `Shoot down four enemy fighters that hunt you. Better pilots turn harder and earn a better medal.` It can be flown in all five cities; the other five are San Francisco only. Correct "All five missions are set here" (San Francisco text) and "Five missions over San Francisco" (Missions.astro), and any other text this makes wrong.
- **S2 Combat.** Show what is new in a fight: bandits fire guns and missiles back; choose Rookies (MiG-29, bronze), Veterans (Su-35, silver) or Aces (Su-57, gold); damage costs power and control, and an engine fire goes out after 3 seconds at idle throttle; flares `X` and chaff `Shift+X`, 12 of each, Dogfight only.
- **S3 Ejection.** Hold `Backspace` for one second, or click in both gamepad sticks, in any flight: canopy, rocket seat, parachute, landing on ground or water. In two-seaters the back seat leaves first. Enemy pilots bail out too.
- **S4 Hangar and people.** The hangar hall, vehicles and tools are photorealistic; five ground crew (marshaller, inspector, mechanic, driver, fitter) move with recorded human movement; a scanned pilot in G-suit, helmet and mask sits in every jet.
- **S5 Joystick page.** `F2`, Joystick tab: a live 3D picture of the stick or gamepad; press a control and choose what it does. Each controller keeps its own setup.
- **S6 Cockpits.** All 18 jets: click switches and displays in flight, `J` leans in (and frees the mouse), `-` and `=` change the display page.
- **S7 Controls.** Add the keys above that a new player needs, plus fire `Space`, change weapon `Z`, next target `T`. Mention guns and missiles, which the site omits.
- **S8 Credits.** Add Microsoft Rocketbox (Microsoft, MIT, © 2020; pilot, ground crew and their recorded movement; https://github.com/microsoft/Microsoft-Rocketbox), Poly Haven (CC0; hangar equipment, surfaces, tools, airfield panorama; https://polyhaven.com), ambientCG (CC0; wear on vehicles, pilot gear and cockpits; https://ambientcg.com) and Inter (SIL OFL 1.1; cockpit lettering; https://rsms.me/inter/). Extend the licence type for MIT, CC0 and OFL.
- **S9 Footage.** New seamless clips `public/film/clips/<id>.mp4` and stills `src/assets/shots/<id>.jpg` for ids `dogfight` (combat HUD visible, bandit in view), `ejection` (seat or parachute with the pilot clearly visible) and `crew` (ground crew at work by a jet), plus a still only for `joystick` (setup page with a stick shown). Same size, encoding and naming approach as the city clips. Replace the outdated `src/assets/shots/hero-1730.jpg` (old pilot) with the same kind of view.
- **S10 Site behaviour.** New sections keep the existing visual identity, reduced motion (stills, videos paused by choice), no-JS, keyboard use, and no sideways overflow from 320 px up. No download link is invented.
- **S11 Docs.** README and the header of `game.ts` name commit `8e7c7ee`; README lists the new sections and how to record the new shots.

## Tasks

- [x] T1 Record and encode the footage: S9, filming part of S11. Route: worker. Commit: a8e28d9
- [x] T2 Page text, sections, controls, credits: S1-S8, S10, S11. Route: worker. Commit: 3168282
- [x] T3 Put both together, check in a browser at desktop and phone sizes: S1-S11. Route: inline. Commit: 3168282 (README and media in a8e28d9)

## Log

- L1 (user, verbatim): "update the web page with all the new functionality of the game"
- L2: Inventory of `f042953..8e7c7ee` done read-only. Mission list, briefings, keys and ejection hold time spot-checked in `flight/missions/board.gd`, `flight/main.gd`, `flight/ejection/ejection.gd`.
- L3: The 17 cockpits and 18 hangar turns were already re-recorded on 26-27 December.
- L4: The app closed while the first T1 and T2 workers ran. Partial edits kept on disk (scripts/film/film.gd; page data, components, README) and handed to replacement workers. Filming scratch folder: `/tmp/skyline-s9.1yHn`.
- L4: T2 returned: check and build pass in a temporary copy with placeholder media; browser checks clean at 1440, 820, 390, 320, reduced motion and no JS. Parent corrected "Every hit costs power" to "Heavy damage costs power" (`hull.gd` power() is full above 70 health). T2 stays open until the page builds with the real footage.
- L5: T2 delivered; builds with placeholder media. Fact check of all new copy against `8e7c7ee`: five claims corrected (Mirage 2000 is unarmed; `P` opens photo mode and `J` saves; crew bodies use recorded movement but hands and eyes are animated by code; pilots show in the hangar after `U`; the ring names switches, not displays). "Scanned" (S4) is left out of the page: only a code comment supports it.
- L6: T1 delivered: `dogfight`, `ejection`, `crew` clips and stills, `joystick` still, new `hero-1730`. T3: focus 40/47/54, alt text matched to the footage, README recording commands added. `astro check` 0 errors, build 2 pages; headless Chrome at 1440, 820, 390 and 320 px: no overflow, no console or network errors, all three clips play.
- L7: Slice boundary: a8e28d9 holds the filming scripts, media and README; 3168282 holds the page. Not pushed: `main` deploys the live site, so publishing is the user's decision.

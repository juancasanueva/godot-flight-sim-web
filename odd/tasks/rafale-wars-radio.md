# Rafale M, three wars, radio voices and realistic flight on the website

Bring the showcase site from game commit `bc9afbb` to `06482f6`. Branch `feat/rafale-wars-radio`, delivery `ask-on-risk`; `main` deploys the live site, so publishing is the user's decision.
Game (never modify, never run in place): `/Users/juancasanueva/programming/godot/godot-flight-sim`. Code wins over its README. Checks: `pnpm check`, `pnpm build`, headless Chrome.

## Specs

- **S1 Rafale M.** 19th aircraft: id `rafale`, label `Rafale M`, last in the hangar, with a hangar turn (`spin-rafale`) and its own cockpit (`ck-rafale`, the 18th). Every count of jets says 19. The rail of cockpits still fits from 320 px up, with no name cut off.
- **S2 TOTAL WAR in three cities.** San Francisco Bay, New York and Cape Town each have a war and a save of their own (`flight/campaign/theatres/`). Show for each: who holds which airfields, the front, the field that must not fall (NAS Alameda, Newark Liberty, Ysterplaat), and its war map. In Cape Town mountains hide jets from radar. Correct every line that says the campaign is San Francisco only.
- **S3 Radio.** Wingmen, AWACS controller, towers, carrier, back seat and cockpit speak, with subtitles; `N` switches the radio off and on. Visitors can listen to real calls of the game. The voices are synthetic, and the page says so.
- **S4 Realistic flight.** A choice in the settings (`F2`), Arcade by default: each jet has its own weight, wings, engines and limits, the wings stall, turns and climbs cost speed, hard turns darken the view. Figures come from `flight/airframe/envelope.gd`. A clip shows a hard turn.
- **S5 Weapon names.** The combat display names the missiles of each jet (AIM-9X and AIM-120 on the F-16, MICA and Meteor on the Rafale M). The dogfight clip is filmed again if it still shows the old words.
- **S6 Airports.** New York: Floyd Bennett Field (KNOP), Teterboro (KTEB). Cape Town: Wingfield (FAWF), Youngsfield (FAYF).
- **S7 Controls, credits, docs.** `N` in the controls. Credits: Rafale model (bohmerang, CC BY-NC-SA 4.0), Kokoro-82M (Apache 2.0) and the attributions of its training data. README and headers name `06482f6`, and README lists the new sections, shots and commands.
- **S8 Site behaviour.** Existing visual identity, reduced motion, no-JS, keyboard use, no sideways overflow from 320 px up. Sound only plays when asked for, one call at a time.

## Tasks

- [x] T1 Footage and sound: S1-S5. Route: inline. Commit a93f8d4.
- [x] T2 Page, data, credits, docs: S1-S8. Route: inline. Commit be4b614.
- [x] T3 Fact check and browser check at desktop and phone sizes. Route: inline.

## Log

- L1 (user, 2026-12-29, verbatim): "update the web page with the new functionallity of the game"
- L2: Inventory of `bc9afbb..06482f6` from the game's READMEs, task documents and code. No writer reason: the film script, the data and the page depend on each other.
- L3 (2026-12-29): The first radio recordings had the right length but no words in them: `mix_audio` got the inverse of the rate. Fixed in `film.gd`; faster-whisper `base.en` now reads all six calls as they are written in `game.ts`.
- L4: `campaign-plan` and `campaign-debrief` were recorded again and match the site, so their pictures stay. No black frames in `turn`, `dogfight` and `cockpit-rafale`.
- L5: `pnpm check` and `pnpm build` pass. Headless Chrome at 1440, 1200, 820, 390 and 320 px: no overflow, no cut names, no errors, sound silent until asked and one call at a time, works by keyboard and without JavaScript. New credit links answer 200.
- L6: Next step: merge into `main` and push, which publishes the site. The user decides.

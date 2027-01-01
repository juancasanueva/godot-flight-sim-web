# Skyline Flight website

The showcase site for **Skyline Flight**, a flight simulator for Windows, macOS and Linux built in Godot 4.8, with 20 jets over San Francisco, New York, Paris, Rio de Janeiro and Cape Town.

![An F-16 flying past the Golden Gate Bridge](src/assets/shots/hero-1730.jpg)

All the footage on the page was recorded from the game:

- **Opening:** scrolling flies an F-16 under the Golden Gate and into downtown, from dawn to night.
- **Cities:** full-screen video loops of the five cities.
- **Cockpits:** a video loop from the pilot's seat of all 20 jets. The F-16 and Barak II share one.
- **Hangar:** all 20 jets turn a full 360° by dragging or with a slider. Below it, a video loop shows the ground crew at work.
- **Missions:** the six missions and what each one asks for.
- **Campaign:** the TOTAL WAR campaign in San Francisco, New York and Cape Town: the war maps, one of them with the clock running, and how a sortie is planned, flown and graded.
- **Dogfight:** a fight against enemy jets, the pilots you can choose to face, and how weapons, flares and damage work.
- **Radio:** six calls to listen to, from the controller to the cockpit. Nothing plays until a visitor asks for it.
- **Realistic flight:** a hard turn in the realistic flight model, and what six of the jets can do in it.
- **Ejection:** the way out of any jet, from the seat to the parachute.
- **Controls:** the keys to get started, and the page where you set up a joystick or gamepad.
- **Download:** the game for Windows, macOS and Linux, from its [releases on GitHub](https://github.com/juancasanueva/godot-flight-sim/releases).
- **Credits:** a page with every author and licence.

With reduced motion turned on, visitors get still pictures and can choose to play the videos. The page also works without JavaScript.

## Run it

You need Node.js 22.23.4 or newer and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

Then open <http://localhost:4321>.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm check` | Checks the types in Astro and TypeScript files |
| `pnpm build` | Builds the site into `dist/` |
| `pnpm preview` | Serves the built site locally |

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/game.ts` | The download, cities, airports, aircraft, cockpits, missions, the campaign, radio calls, flight limits, enemy pilots, ground crew and controls |
| `src/data/credits.ts` | Authors and licences of the models, people, surfaces, lettering, voices and map data |
| `src/data/film.ts` | Frame counts of the footage and the clock in the opening |
| `src/components/` | The sections of the page, and the parts they share |
| `src/assets/shots/` | Still pictures |
| `public/film/` | Opening frames, video loops, hangar turns and radio calls (about 115 MB) |
| `scripts/film-game.mjs` | Records raw frames from the game, using the shots in `scripts/film/shots.json` |
| `scripts/encode-film.mjs` | Turns raw game frames into the files above |

The facts in `game.ts` come from the game's source code at commit `06482f6`. Check them again when the game changes.

## Update the footage

Recording needs macOS, Godot 4.8 and a copy of [the game](https://github.com/juancasanueva/godot-flight-sim). Name the shots to redo, or leave them out to record everything. For example, to redo only the F-14 cockpit:

```sh
node scripts/film-game.mjs <game-folder> <raw-folder> ck-tomcat
node scripts/encode-film.mjs <raw-folder> clips
```

It films a temporary copy, so the game folder and your saved progress stay untouched. It replaces any earlier frames of the same shot in the raw folder. Set `GODOT` if Godot is not in `/Applications`. Camera paths, aircraft and time of day are in `scripts/film/shots.json`.

The encoder needs `ffmpeg` with `libx264`. Give it a folder of raw frames, and optionally which parts to redo:

```sh
node scripts/encode-film.mjs <raw-folder>
node scripts/encode-film.mjs <raw-folder> hero clips stills hangar radio
```

City and cockpit clips without a raw folder keep their current files. The raw folder can contain:

| Folder | Frames |
| --- | --- |
| `hero`, `hero-m` | `000.jpg`… for the wide and tall opening, plus `m000.png`… with the jet alone on a transparent background |
| `sf`, `nyc`, `paris`, `rio`, `cape` | `000.jpg`… at 30 frames per second, for the cities |
| `dogfight`, `ejection`, `crew` | `000.jpg`… at 30 frames per second, for the Dogfight, ejection and ground crew |
| `turn` | `000.jpg`… at 30 frames per second, for the hard turn in the Realistic flight section |
| `campaign`, `sortie` | `000.jpg`… at 30 frames per second, for the war map and the attack in the Campaign section |
| `campaign-plan`, `campaign-debrief` | A single `000.jpg`, for the planning page and the debrief of the campaign |
| `war-bay`, `war-york`, `war-cape` | A single `000.jpg`, for the war map of each city |
| `radio` | `000.wav`… with one call each, in the order of `calls` in `scripts/film/shots.json` |
| `joystick`, `hero-1730` | A single `000.jpg`, for the joystick page and the social preview |
| `ck-<aircraft>` | `000.jpg`… at 30 frames per second, for the cockpits, for example `ck-falcon` |
| `spin-<aircraft>` | `00.jpg`… for one full turn, for example `spin-falcon` |

This also replaces the still pictures of the cities, cockpits and hangar. If the number of opening or hangar frames changes, update `src/data/film.ts`.

The raw frames are not in this repository.

## Deploy

The site is live at <https://skyline-flight-web.vercel.app>. Every push to `main` deploys to production through the `skyline-flight-web` project on Vercel. If the address changes, update `site` in `astro.config.mjs`; link previews depend on it.

## Update the download

The files and their sizes are in `release` in `src/data/game.ts`. After a new release of the game, change the version and the sizes there, check that the number of parts and the pattern of the file names are still the same, and read its release notes for changes in how to install or play it. If the display in flight changed, record the clips that show it again.

## Credits and licences

The aircraft and most other models in the footage were made by third parties under Creative Commons licences. **Many of them, including the F-16, allow non-commercial use only.** The people come from Microsoft Rocketbox, under the MIT licence. The voices on the radio are synthetic and were made with Kokoro-82M, under the Apache License 2.0. The full list is on the site's credits page and in [`src/data/credits.ts`](src/data/credits.ts).

This repository does not have a licence of its own yet.

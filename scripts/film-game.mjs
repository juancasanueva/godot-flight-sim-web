// Records raw frames from the game for encode-film.mjs.
// Usage: node scripts/film-game.mjs <game folder> <raw folder> [shot ...]
// Shots are the names in film/shots.json: hero, hero-m, sf, nyc, paris, rio, cape, dogfight, ejection, crew,
// joystick, campaign, sortie, campaign-plan, campaign-debrief, war-bay, war-york, war-cape, turn, radio, hero-1730,
// ck-<aircraft>, spin-<aircraft>. The radio shot is sound: one NNN.wav for each call.
// It works on a temporary copy with its own HOME, so the game folder and saved progress stay untouched.
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const godot = process.env.GODOT ?? '/Applications/Godot.app/Contents/MacOS/Godot';
const here = path.join(path.dirname(fileURLToPath(import.meta.url)), 'film');
const shots = JSON.parse(await readFile(path.join(here, 'shots.json'), 'utf8'));
const [game, raw, ...picked] = process.argv.slice(2);
const names = picked.length ? picked : Object.keys(shots);
const unknown = names.filter((name) => !shots[name]);
if (!game || !raw || unknown.length) {
  console.error(unknown.length ? `Unknown shot: ${unknown.join(', ')}` : 'Usage: node scripts/film-game.mjs <game folder> <raw folder> [shot ...]');
  process.exit(1);
}

const work = await mkdtemp(path.join(tmpdir(), 'skyline-film-'));
const copy = path.join(work, 'game');
const home = path.join(work, 'home');

function run(command, args) {
  return new Promise((resolve, reject) => {
    let log = '';
    const child = spawn(command, args, { env: { ...process.env, HOME: home } });
    child.stdout.on('data', (data) => (log += data));
    child.stderr.on('data', (data) => (log += data));
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve(log) : reject(new Error(`${command} exited with ${code}\n${log.slice(-3000)}`))));
  });
}

try {
  await mkdir(home);
  console.log('Copying and importing the game…');
  await run('cp', ['-cR', path.resolve(game), copy]);
  await run(godot, ['--headless', '--path', copy, '--import']);

  for (const name of names) {
    const { city, width, height, ...shot } = shots[name];
    const dir = path.join(path.resolve(raw), name);
    const file = path.join(work, 'shot.json');
    await rm(dir, { recursive: true, force: true }); // Old frames would end up in the new clip.
    await mkdir(dir, { recursive: true });
    await writeFile(file, JSON.stringify([{ ...shot, dir }]));
    const log = await run(godot, [
      '--audio-driver', 'Dummy', '--fixed-fps', '60', '--path', copy, '-s', path.join(here, 'film.gd'),
      '--', `--city=${city}`, `--shots=${file}`, `--width=${width}`, `--height=${height}`,
    ]);
    // Godot also exits with 0 after a script error, so count the frames, or the calls of the radio.
    const frames = (await readdir(dir)).filter((file) => /^\d+\.(jpg|wav)$/.test(file)).length;
    if (frames !== shot.count) throw new Error(`${name}: ${frames} of ${shot.count} frames\n${log.slice(-3000)}`);
    console.log(`${name}: ${frames} frames`);
    // A busy graphics card can leave black frames in a shot that is otherwise complete.
    if (log.includes('timeout waiting for fence')) console.warn(`${name}: the graphics card stalled. Look for black frames, or record it again with nothing else running.`);
  }
} finally {
  await rm(work, { recursive: true, force: true });
}

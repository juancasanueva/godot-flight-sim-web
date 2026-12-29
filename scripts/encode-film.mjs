// Turns raw frames recorded from the game into the web files in public/film and src/assets/shots.
// Usage: node scripts/encode-film.mjs <raw folder> [hero|clips|stills|hangar|radio ...]
// Raw folder: hero, hero-m (NNN.jpg + mNNN.png jet mattes), sf, nyc, paris, rio, cape, dogfight, ejection, crew,
// joystick, campaign, sortie, campaign-plan, campaign-debrief, war-bay, war-york, war-cape, turn, radio (NNN.wav),
// hero-1730, ck-<aircraft>, spin-<aircraft>.
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const [raw, ...only] = process.argv.slice(2);
if (!raw) throw new Error('Pass the folder with the raw frames.');
const wants = (part) => only.length === 0 || only.includes(part);
const out = path.resolve('public/film');
const shots = path.resolve('src/assets/shots');
const listed = JSON.parse(await readFile(new URL('film/shots.json', import.meta.url), 'utf8'));
const pad = (n, size) => String(n).padStart(size, '0');

const pool = async (jobs) => {
  await Promise.all(Array.from({ length: Math.max(2, availableParallelism() - 3) }, async () => {
    while (jobs.length) await jobs.shift()();
  }));
};

if (wants('hero')) {
  for (const [from, to, width, height] of [['hero', 'wide', 1600, 900], ['hero-m', 'tall', 720, 1280]]) {
    const dir = path.join(raw, from);
    const target = path.join(out, 'hero', to);
    await mkdir(target, { recursive: true });
    const files = await readdir(dir);
    await pool(files.map((file) => async () => {
      const i = Number(file.match(/\d+/)[0]);
      const frame = sharp(path.join(dir, `${pad(i, 3)}.jpg`)).resize(width, height);
      if (!file.startsWith('m')) {
        await frame.webp({ quality: i === 0 ? 80 : 48, effort: 6 }).toFile(path.join(target, `${pad(i, 3)}.webp`));
        return;
      }
      // Keep the solid airframe and drop the translucent exhaust and light halos.
      // Two passes, because sharp applies linear() before extractChannel() within one pipeline.
      const matte = await sharp(path.join(dir, file)).extractChannel(3).png().toBuffer();
      const alpha = await sharp(matte).linear(8, -1785).resize(width, height).toColourspace('b-w').toBuffer();
      await sharp(await frame.toBuffer())
        .joinChannel(alpha)
        .webp({ quality: i === 0 ? 80 : 66, alphaQuality: 80, effort: 6 })
        .toFile(path.join(target, `cut-${pad(i, 3)}.webp`));
    }));
  }
}

if (wants('clips')) {
  await mkdir(path.join(out, 'clips'), { recursive: true });
  // A clip without new frames keeps the files it has.
  const cities = ['sf', 'nyc', 'paris', 'rio', 'cape'].filter((id) => existsSync(path.join(raw, id)));
  const scenes = ['dogfight', 'ejection', 'crew', 'campaign', 'sortie', 'turn'].filter((id) => existsSync(path.join(raw, id)));
  const cockpits = (await readdir(raw)).filter((name) => name.startsWith('ck-')).map((name) => name.slice(3));
  const clips = [...cities.map((id) => [id, id, `city-${id}`]), ...scenes.map((id) => [id, id, id]), ...cockpits.map((id) => [`ck-${id}`, `cockpit-${id}`, `cockpit-${id}`])];
  for (const [from, name, still] of clips) {
    const input = path.join(raw, from, '%03d.jpg');
    const count = (await readdir(path.join(raw, from))).filter((file) => /^\d+\.jpg$/.test(file)).length;
    const fade = 24;
    // The last frames dissolve into the first ones, so the loop has no visible cut.
    const loop = `[0:v]split[a][b];[a]trim=start_frame=${fade},setpts=PTS-STARTPTS[body];[b]trim=end_frame=${fade},setpts=PTS-STARTPTS[head];[body][head]xfade=transition=fade:duration=${fade / 30}:offset=${(count - 2 * fade) / 30},scale=1600:900:flags=lanczos,format=yuv420p[v]`;
    await run('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', input, '-filter_complex', loop, '-map', '[v]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-movflags', '+faststart', path.join(out, 'clips', `${name}.mp4`)]);
    // The clip opens on the still, unless shots.json names a frame that tells more on its own.
    await sharp(path.join(raw, from, `${pad(listed[from]?.still ?? fade, 3)}.jpg`)).jpeg({ quality: 88 }).toFile(path.join(shots, `${still}.jpg`));
  }
}

if (wants('stills')) {
  for (const id of ['joystick', 'campaign-plan', 'campaign-debrief', 'war-bay', 'war-york', 'war-cape', 'hero-1730'].filter((id) => existsSync(path.join(raw, id)))) {
    await sharp(path.join(raw, id, '000.jpg')).jpeg({ quality: 88 }).toFile(path.join(shots, `${id}.jpg`));
  }
}

if (wants('hangar')) {
  const jets = (await readdir(raw)).filter((name) => name.startsWith('spin-'));
  for (const jet of jets) {
    const id = jet.slice(5);
    const target = path.join(out, 'hangar', id);
    await mkdir(target, { recursive: true });
    const files = await readdir(path.join(raw, jet));
    await pool(files.map((file) => async () => {
      await sharp(path.join(raw, jet, file)).resize(1280, 720).webp({ quality: 62, effort: 6 }).toFile(path.join(target, file.replace('.jpg', '.webp')));
    }));
    await sharp(path.join(raw, jet, '00.jpg')).jpeg({ quality: 88 }).toFile(path.join(shots, `hangar-${id}.jpg`));
  }
}

if (wants('radio') && existsSync(path.join(raw, 'radio'))) {
  const target = path.join(out, 'radio');
  await mkdir(target, { recursive: true });
  for (const [i, [who]] of listed.radio.calls.entries()) {
    // The speakers are recorded at different levels. This brings them to the same loudness.
    await run('ffmpeg', ['-v', 'error', '-y', '-i', path.join(raw, 'radio', `${pad(i, 3)}.wav`), '-af', 'loudnorm=I=-18:TP=-2:LRA=11', '-ar', '24000', '-ac', '1', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', path.join(target, `${who}.m4a`)]);
  }
}

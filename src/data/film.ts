/**
 * Footage recorded from the game, in public/film. Every frame is an engine render.
 * hero/{wide,tall}/000.webp…  scroll-driven flight; cut-000.webp… is the jet alone.
 * hangar/<aircraft>/00.webp…  one full turn around each jet.
 * clips/<name>.mp4            seamless loops.
 */
export const film = {
  hero: {
    wide: { frames: 144, cuts: 46, width: 1600, height: 900 },
    tall: { frames: 96, cuts: 29, width: 720, height: 1280 },
  },
  spin: 36,
};

/** Hour of the day shown at each point of the hero flight (0 to 1). */
export const heroClock: [number, number][] = [
  [0, 7],
  [0.16, 8],
  [0.32, 10.5],
  [0.46, 13],
  [0.6, 16],
  [0.76, 18],
  [0.9, 20],
  [1, 22.5],
];

export const filmBase = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/film`;

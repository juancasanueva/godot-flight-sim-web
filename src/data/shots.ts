import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.jpg', {
	eager: true,
});

/** Looks up a screenshot by file name and fails the build when it is missing. */
export function shot(name: string): ImageMetadata {
	const file = files[`../assets/shots/${name}.jpg`];
	if (!file) throw new Error(`Missing screenshot: src/assets/shots/${name}.jpg`);
	return file.default;
}

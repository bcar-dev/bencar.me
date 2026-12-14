import path from 'node:path';
import type { ImageMetadata } from 'astro';
import sharp from 'sharp';

/**
 * Resolve a frontmatter `heroImage` string (e.g. "/assets/img/2026/foo/bar.png")
 * to an optimizable `ImageMetadata` object for Astro's `<Image>` component.
 *
 * Images live in `src/assets/img/**`; frontmatter keeps the old `/assets/...`
 * path so `src/lib/posts.ts` (which parses frontmatter with fs/gray-matter) stays
 * framework-agnostic. The `/src` prefix maps the public-style path onto the glob keys.
 */
const images = import.meta.glob<{ default: ImageMetadata }>(
    '/src/assets/img/**/*.{png,jpg,jpeg,webp,avif,gif}',
    { eager: true }
);

export function getHeroImage(heroImage?: string): ImageMetadata | undefined {
    if (!heroImage) return undefined;
    return images[`/src${heroImage}`]?.default;
}

/** Width and height of the square thumbnails made by `getHeroThumbnail`. */
export const THUMBNAIL_SIZE = 768;

/**
 * A square WebP of a frontmatter `heroImage`: the whole cover, centered on bands of its own
 * background color (the median of its top row). For covers drawn edge to edge, which a square
 * crop would cut. The bands are part of the image because dark mode browser extensions
 * repaint CSS background colors but leave images alone.
 */
export async function getHeroThumbnail(heroImage: string): Promise<Buffer> {
    const file = path.resolve(`src${heroImage}`);
    const { width } = await sharp(file).metadata();
    // Raw pixels: sharp's stats() ignores extract() and would average the whole image.
    const { data, info } = await sharp(file)
        .extract({ left: 0, top: 0, width, height: 1 })
        .raw()
        .toBuffer({ resolveWithObject: true });
    const median = (channel: number): number => {
        const values = Array.from({ length: width }, (_, x) => data[x * info.channels + channel]);
        return values.sort((a, b) => a - b)[width >> 1];
    };
    return sharp(file)
        .resize({
            width: THUMBNAIL_SIZE,
            height: THUMBNAIL_SIZE,
            fit: 'contain',
            background: { r: median(0), g: median(1), b: median(2) },
        })
        .webp()
        .toBuffer();
}

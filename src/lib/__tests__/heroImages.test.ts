import { describe, it, expect } from 'vitest';
import sharp from 'sharp';
import { getHeroImage, getHeroThumbnail, THUMBNAIL_SIZE } from '../heroImages';

describe('getHeroImage', () => {
    it('returns undefined when no path is given', () => {
        expect(getHeroImage()).toBeUndefined();
        expect(getHeroImage(undefined)).toBeUndefined();
    });

    it('returns undefined for a path with no matching asset', () => {
        expect(getHeroImage('/assets/img/2026/does-not-exist/nope.png')).toBeUndefined();
    });

    it('resolves an existing frontmatter hero path to optimizable image metadata', () => {
        const img = getHeroImage('/assets/img/2026/hello-world/cover.jpg');
        expect(img).toBeDefined();
        expect(typeof img?.src).toBe('string');
        expect(img?.width).toBeGreaterThan(0);
        expect(img?.height).toBeGreaterThan(0);
    });
});

describe('getHeroThumbnail', () => {
    it('makes a square WebP whose bands match the background of the cover', async () => {
        const cover = '/assets/img/2026/a-weekend-of-herdr-mods/cover.jpg';
        const thumbnail = sharp(await getHeroThumbnail(cover));
        const pixel = async (
            image: ReturnType<typeof sharp>,
            left: number,
            top: number
        ): Promise<number[]> => [
            ...(await image.clone().extract({ left, top, width: 1, height: 1 }).raw().toBuffer()),
        ];

        const { width, height, format } = await thumbnail.metadata();
        expect([width, height, format]).toEqual([THUMBNAIL_SIZE, THUMBNAIL_SIZE, 'webp']);

        // Top left of the band against top left of the cover: same color, give or take compression.
        const [band, background] = await Promise.all([
            pixel(thumbnail, 0, 0),
            pixel(sharp(`src${cover}`), 5, 5),
        ]);
        band.slice(0, 3).forEach((channel, i) =>
            expect(Math.abs(channel - background[i])).toBeLessThanOrEqual(3)
        );
    });
});

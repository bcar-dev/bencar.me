// @vitest-environment node
import { describe, it, expect, vi } from 'vitest';
import type { APIContext } from 'astro';
import { makePost } from '@/test/factories';
import { getStaticPaths, GET } from '../[slug].webp';

const getAllPosts = vi.fn();
const getHeroThumbnail = vi.fn();
vi.mock('@/lib/posts', () => ({ getAllPosts: () => getAllPosts() }));
vi.mock('@/lib/heroImages', () => ({
    getHeroThumbnail: (heroImage: string) => getHeroThumbnail(heroImage),
}));

describe('thumbnails/[slug].webp.ts', () => {
    it('makes a page only for the posts whose cover is marked contain', () => {
        getAllPosts.mockReturnValue([
            makePost({ slug: 'no-cover' }),
            makePost({ slug: 'cropped', frontmatter: { heroImage: '/assets/img/a.png' } }),
            makePost({
                slug: 'wide',
                frontmatter: { heroImage: '/assets/img/wide.png', heroImageFit: 'contain' },
            }),
        ]);
        expect(getStaticPaths()).toEqual([
            { params: { slug: 'wide' }, props: { heroImage: '/assets/img/wide.png' } },
        ]);
    });

    it('serves the square thumbnail of the cover as WebP', async () => {
        getHeroThumbnail.mockResolvedValue(Buffer.from([1, 2, 3]));
        const response = await GET({
            props: { heroImage: '/assets/img/wide.png' },
        } as unknown as APIContext);
        expect(getHeroThumbnail).toHaveBeenCalledWith('/assets/img/wide.png');
        expect(response.headers.get('Content-Type')).toBe('image/webp');
        expect([...new Uint8Array(await response.arrayBuffer())]).toEqual([1, 2, 3]);
    });
});

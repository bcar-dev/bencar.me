import type { APIRoute, GetStaticPaths } from 'astro';
import { getHeroThumbnail } from '@/lib/heroImages';
import { getAllPosts } from '@/lib/posts';

/** Square thumbnails of the covers marked `heroImageFit: 'contain'`, used by PostCard. */
export const getStaticPaths = (() =>
    getAllPosts()
        .filter((post) => post.frontmatter.heroImage && post.frontmatter.heroImageFit === 'contain')
        .map((post) => ({
            params: { slug: post.slug },
            props: { heroImage: post.frontmatter.heroImage! },
        }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
    new Response(new Uint8Array(await getHeroThumbnail(props.heroImage as string)), {
        headers: { 'Content-Type': 'image/webp' },
    });

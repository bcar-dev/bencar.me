/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

// getViteConfig wires up Astro's pipeline (Vue integration, content collections,
// astro:assets, import.meta.glob) so tests can import both .astro and .vue files.
export default getViteConfig({
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    test: {
        environment: 'jsdom',
        // The on-disk module cache keeps import.meta.glob results from an earlier run, so an image added or removed
        // under src/assets went unseen and the blog content test checked a stale list.
        fsModuleCache: false,
        globals: true,
        setupFiles: ['./src/test/setup.ts'],
        include: ['src/**/*.{test,spec}.{ts,tsx}', 'scripts/**/*.{test,spec}.{ts,tsx}'],
        coverage: {
            provider: 'v8',
            include: ['src/**/*.{ts,vue,astro}', 'scripts/**/*.mjs'],
            exclude: [
                'src/**/*.{test,spec}.{ts,tsx}',
                'src/**/__tests__/**',
                'scripts/**/__tests__/**',
                'src/test/**',
                'src/types/**',
                'src/content.config.ts',
                'src/env.d.ts',
                // Browser-only Pagefind loader: a native dynamic import of a public
                // asset that can't run under jsdom (Search.vue's behavior is tested
                // with this module mocked).
                'src/lib/pagefind.ts',
            ],
            reporter: ['text', 'text-summary'],
            // 100% across .ts, .vue, .astro and the build script, except a few template
            // branches of Navigation, TableOfContents and TagFilter: the Astro page tests
            // also render them on the server, where a menu is never open, no heading is
            // current and no tag is selected (and /* v8 ignore */ doesn't work in .vue).
            thresholds: { lines: 100, functions: 100, statements: 100, branches: 99 },
        },
    },
});

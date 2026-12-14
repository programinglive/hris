import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            ssr: 'resources/js/ssr.tsx',
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            'ziggy-js': resolve(__dirname, 'vendor/tightenco/ziggy'),
            '@': resolve(__dirname, 'resources/js'),
        },
    },
    server: {
        hmr: {
            overlay: false,
            host: 'localhost',
            port: 5173,
        },
    },
    optimizeDeps: {
        include: ['@inertiajs/react', 'react-hook-form', 'zod', 'react', 'react-dom'],
    },
    build: {
        chunkSizeWarningLimit: 1000,
        rollupOptions: {
            output: {
                // Rolldown (vite 8) requires the function form; the object form
                // is no longer accepted.
                manualChunks(id: string): string | null {
                    if (!id.includes('node_modules')) return null;
                    const groups: Array<[string, string[]]> = [
                        ['vendor', ['/react/', '/react-dom/', '/@inertiajs/']],
                        ['form', ['/react-hook-form/', '/zod/']],
                    ];
                    for (const [chunk, markers] of groups) {
                        if (markers.some((marker) => id.includes(marker))) return chunk;
                    }
                    return null;
                },
            }
        }
    }
});
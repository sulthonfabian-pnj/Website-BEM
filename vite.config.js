import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

/**
 * Pisahkan vendor besar agar tidak ada chunk yang mendekati batas 1 MB
 * InfinityFree. Pengelompokan dibuat per-paket, bukan per-fitur, supaya
 * dependensi yang saling terkait tetap berada di chunk yang berdekatan.
 */
function vendorChunks(id) {
    if (!id.includes('node_modules')) {
        return undefined;
    }

    // Editor BlockNote dan dependensinya.
    if (id.includes('@emoji-mart') || id.includes('emoji-mart')) {
        return 'vendor-emoji';
    }
    if (id.includes('@blocknote/core')) {
        return 'vendor-blocknote-core';
    }
    if (id.includes('@blocknote/react')) {
        return 'vendor-blocknote-react';
    }
    if (id.includes('@blocknote/mantine')) {
        return 'vendor-blocknote-mantine';
    }
    if (id.includes('@mantine')) {
        return 'vendor-mantine';
    }
    if (id.includes('@tiptap')) {
        return 'vendor-tiptap';
    }
    if (id.includes('prosemirror') || id.includes('y-prosemirror')) {
        return 'vendor-prosemirror';
    }
    if (id.includes('@floating-ui')) {
        return 'vendor-floating-ui';
    }

    // React dan routing.
    if (id.includes('react-router') || id.includes('@remix-run/router')) {
        return 'vendor-react-router';
    }
    if (
        id.includes('/react/') ||
        id.includes('/react-dom/') ||
        id.includes('/scheduler/') ||
        id.includes('react-is')
    ) {
        return 'vendor-react';
    }

    // Vendor UI/utility lainnya.
    if (id.includes('@tanstack')) {
        return 'vendor-tanstack';
    }
    if (
        id.includes('recharts') ||
        id.includes('d3-') ||
        id.includes('victory-vendor')
    ) {
        return 'vendor-charts';
    }
    if (id.includes('lucide-react') || id.includes('react-icons')) {
        return 'vendor-icons';
    }
    if (
        id.includes('framer-motion') ||
        id.includes('motion-dom') ||
        id.includes('motion-utils')
    ) {
        return 'vendor-motion';
    }
    if (id.includes('swiper')) {
        return 'vendor-swiper';
    }

    return 'vendor-misc';
}

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/main.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    build: {
        // Batas nyata InfinityFree adalah 1 MB per file. Peringatan Vite
        // dinaikkan ke 900 KB agar konsisten dengan validasi packaging.
        chunkSizeWarningLimit: 900,
        rollupOptions: {
            output: {
                manualChunks: vendorChunks,
            },
        },
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});

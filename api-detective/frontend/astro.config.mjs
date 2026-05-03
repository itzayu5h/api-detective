// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ['lucide-react', 'framer-motion', '@radix-ui/react-collapsible', '@radix-ui/react-tooltip', 'shiki']
    }
  }
});
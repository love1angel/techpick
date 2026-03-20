// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://love1angel.github.io',
	base: '/techpick',
	integrations: [mdx(), sitemap()],
});

// @ts-check

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://iseppower.github.io',
	base: '/',
	trailingSlash: 'always',
	output: 'static',
	integrations: [mdx(), react(), sitemap()],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Mona Sans',
			cssVariable: '--font-mona',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/mona-sans-variable.woff2'],
						weight: '200 900',
						stretch: '75% 125%',
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});

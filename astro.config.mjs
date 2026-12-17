// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://ictgreppi.github.io',
	// TODO: sostituire con il nome del nuovo repository (es. '/informatica_quarta')
	base: '/template_corso_ict',
	markdown: {
		gfm: true,
	},
	integrations: [
		starlight({
			// TODO: sostituire con il titolo del corso
			title: 'Appunti del Corso',
			description: 'Dispense didattiche — I.I.S.S. Alessandro Greppi (Dipartimento ICT).',
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				},
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=JetBrains+Mono:wght@400;600&display=swap',
					},
				},
			],
			tableOfContents: {
				minHeadingLevel: 2,
				maxHeadingLevel: 4,
			},
			logo: {
				src: './src/assets/greppi_net.png',
			},
			customCss: [
				'./src/styles/custom.css',
			],
			components: {
				ThemeSelect: './src/components/MenuToggle.astro',
				Footer: './src/components/PageFooter.astro',
			},
			sidebar: [
				{
					label: '📘 Modulo 1 — Introduzione',
					collapsed: true,
					items: [
						{ slug: 'lezioni/modulo1/00-overview1' },
						{ slug: 'lezioni/modulo1/01-lezione11' },
						{ slug: 'lezioni/modulo1/02-ripasso1' },
						{
							label: '🧪 Laboratorio Modulo 1',
							collapsed: false,
							autogenerate: { directory: 'Lezioni/modulo1/lab' },
						},
					],
				},
			],
		}),
	],
});

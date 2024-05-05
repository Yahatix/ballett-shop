import adapter from '@sveltejs/adapter-auto';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter(),
		alias: {
			'$lib/*': 'src/lib/*',
			'$src/*': 'src/*',
			'@/*': '.'
		}
	},
	vitePlugin: {
		inspector: {
			openKey: 'meta-shift'
		}
	}
};

export default config;

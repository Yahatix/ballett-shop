/** @type {import('tailwindcss').Config}*/
const config = {
	content: ['./src/**/*.{html,js,svelte,ts}'],

	theme: {
		extend: {}
	},

	plugins: [require('daisyui')],
	daisyui: {
		themes: [
			{
				light: {
					...require('daisyui/src/theming/themes')['light']
				},
				dark: {
					...require('daisyui/src/theming/themes')['sunset']
				}
			}
		]
	}
};

module.exports = config;

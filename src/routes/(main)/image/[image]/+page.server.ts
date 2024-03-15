import bilder from '$src/bilder.json';
import { error } from '@sveltejs/kit';

export async function load({ params }) {
	const image = bilder.find((bild) => bild.name === params.image);

	if (!image) {
		error(404, `Das Bild "${params.image}" wurde nicht gefunden.`);
	}

	return {
		image
	};
}

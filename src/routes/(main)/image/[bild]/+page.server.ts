import bilder from '$src/bilder.json';
import { error } from '@sveltejs/kit';

export async function load({ params }) {
	const bild = bilder.find((bild) => bild.name === params.bild);

	if (!bild) {
		error(404, `Das Bild "${params.bild}" wurde nicht gefunden.`);
	}

	return {
		bild
	};
}

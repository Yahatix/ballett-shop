import bilder from '$src/bilder.json';

export async function load({ params }) {
	const bild = bilder.find((bild) => bild.name === params.bild)

	if (!bild) {
		throw new Error(`Bild ${params.bild} not found`)
	}

	return {
		bild
	}
}

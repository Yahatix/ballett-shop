import bilder from '$src/bilder.json';

export async function load({ params, url }) {
	const offset = +(url.searchParams.get('page') || 0) * 25;
	const filter = url.searchParams.get('filter');

	if (params.collection === 'all') {
		return {
			bilderTotal: bilder.length,
			bilder: bilder.slice(offset, offset + 25)
		};
	}

	console.log('params.collection', params.collection);

	const collection = bilder.filter((bild) => bild.keywords.includes(params.collection));

	return {
		bilderTotal: collection.length,
		bilder: collection.slice(offset, offset + 25)
	};
}

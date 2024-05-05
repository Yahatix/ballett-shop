<script lang="ts">
	import { keywords } from '$lib/keywords';
	import bilder from '$src/bilder.json';

	const countPerCollection = new Map();

	bilder.forEach((bild) => {
		bild.keywords.forEach((keyword) => {
			const count = countPerCollection.get(keyword) || 0;
			countPerCollection.set(keyword, count + 1);
		});
	});
</script>

<main
	class="grid grid-rows-[min-content_auto] px-4 min-h-[calc(100dvh-52px-64px)] max-w-7xl w-full"
>
	<h1 class="mb-8 text-4xl font-semibold">Sammlungen</h1>

	<div class="grid grid-cols-1 min-[847px]:grid-cols-2 2xl:grid-cols-3 gap-4">
		{#each keywords as [keyword, [_, image]]}
			<a href="/collections/{keyword.replaceAll(' ', '_')}">
				<div class="flex justify-center">
					<div class="indicator">
						<span class="indicator-item badge badge-primary">{countPerCollection.get(keyword)}</span
						>
						<div class="card card-compact w-96 bg-base-300 shadow-xl">
							<figure>
								<img
									src="/images/{image}.jpg"
									alt=""
									class="aspect-video object-cover"
									style={`view-transition-name: ${keyword}_${image}`}
								/>
							</figure>
							<div class="card-body">
								<h2 class="card-title">{keyword}</h2>
							</div>
						</div>
					</div>
				</div>
			</a>
		{/each}
	</div>
</main>

<script lang="ts">
	import { keywords } from '$lib/keywords';
	import bilder from '$src/bilder.json';

	const countPerCollection = new Map(
		bilder.reduce<[string, number][]>(
			(acc, cur) => {
				cur.keywords.forEach((keyword) => {
					const index = acc.findIndex(([key]) => key === keyword);
					if (!acc[index]) {
						acc[index] = [keyword, 0];
					}
					acc[index][1]++;
				});

				return acc;
			},
			[...keywords].map((keyword) => [keyword[0], 0])
		)
	);
</script>

<h1 class="mb-8 text-4xl font-semibold">Sammlungen</h1>

<div class="grid grid-cols-1 min-[847px]:grid-cols-2 2xl:grid-cols-3 gap-4">
	{#each keywords as [keyword, [_, image]]}
		<a href="/collections/{keyword}">
			<div class="flex justify-center">
				<div class="indicator">
					<span class="indicator-item badge badge-primary">{countPerCollection.get(keyword)}</span>
					<div class="card card-compact w-96 bg-base-100 shadow-xl">
						<figure><img src={image} alt="" /></figure>
						<div class="card-body">
							<h2 class="card-title">{keyword}</h2>
						</div>
					</div>
				</div>
			</div>
		</a>
	{/each}
</div>

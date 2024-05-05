<script lang="ts">
	import { page } from '$app/stores';
	const { data } = $props();
</script>

<main
	class="grid grid-rows-[min-content_auto] px-4 min-h-[calc(100dvh-52px-64px)] max-w-7xl w-full"
>
	<h1 class="mb-8 text-4xl font-semibold">Bilder</h1>

	<div class="flex flex-row justify-between py-2">
		<div></div>
		<div class="text-gray-400">{data.bilderTotal} Bilder</div>
	</div>

	<div class="grid grid-cols-1 min-[847px]:grid-cols-2 2xl:grid-cols-3 gap-4">
		{#each data.bilder as image}
			<a href="/image/{image.name}" class="flex justify-center group h-fit">
				<div class="card card-compact w-96 bg-base-300">
					<figure>
						<img
							src="/images/{image.name}.jpg"
							alt=""
							class="group-hover:scale-105 group-hover:blur-sm duration-1000"
							style={`view-transition-name: ${$page.params.collection}_${image.name}`}
						/>
					</figure>
					<div class="card-body">
						<h2 class="card-title">{image.name}</h2>
						<p>Von 4€</p>
					</div>
				</div>
			</a>
		{/each}
	</div>
</main>

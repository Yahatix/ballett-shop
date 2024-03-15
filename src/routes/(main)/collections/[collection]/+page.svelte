<script lang="ts">
	export let data;
</script>

<h1 class="mb-8 text-4xl font-semibold">Bilder</h1>

<div class="flex flex-row justify-between py-2">
	<div />
	<div class="text-gray-400">{data.bilderTotal} Bilder</div>
</div>

<div class="grid grid-cols-1 min-[847px]:grid-cols-2 2xl:grid-cols-3 gap-4">
	{#each data.bilder as image}
		<a href="/image/{image.name}" class="flex justify-center group">
			<div class="card card-compact w-96 bg-base-100 shadow-xl shadow-gray-500">
				<figure>
					<img
						src="/images/{image.name}.jpg"
						alt=""
						class="group-hover:scale-105 group-hover:blur-sm duration-1000"
						style={`view-transition-name: ${image.name}`}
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

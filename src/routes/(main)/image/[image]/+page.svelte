<script lang="ts">
	import { Variant, cart, priceMap } from '$lib/stores/cart.svelte';

	const { data } = $props();
	const { image } = data;

	let selectedVariant = $state<Variant>(Variant.Digital);
	let quantity = $state(1);

	const addToCart = () => {
		cart.addItem({ id: image.name, variant: selectedVariant, quantity });
	};
</script>

<main
	class="grid grid-rows-[min-content_auto] px-4 min-h-[calc(100dvh-52px-64px)] max-w-7xl w-full"
>
	<div class="flex flex-row justify-between gap-8">
		<div class="relative w-1/2">
			<img src="/images/{image.name}.jpg" alt="" style={`view-transition-name: ${image.name}`} />
		</div>
		<div class="w-1/2 flex flex-col gap-4">
			<h1 class="text-4xl font-bold">{image.name}</h1>
			<div class="text-xl">{priceMap[selectedVariant].default} €</div>
			<div class="join">
				{#each Object.values(Variant) as variant}
					<input
						type="radio"
						name="variant"
						aria-label={variant}
						value={variant}
						class="btn join-item input-bordered"
						bind:group={selectedVariant}
					/>
				{/each}
			</div>

			<div class="flex flex-col">
				<h2 class="text-4xl mb-2">Anzahl:</h2>
				<div class="join">
					<button class="join-item btn input-bordered" onclick={() => quantity--}>-</button>
					<input class="join-item input input-bordered w-full" bind:value={quantity} />
					<button class="join-item btn input-bordered" onclick={() => quantity++}>+</button>
				</div>
			</div>
			<button class="btn" onclick={addToCart}>In den Warenkorb legen</button>
			<a class="btn btn-outline" href="/checkout">Jetzt zum Checkout</a>
			<p>10 % Rabatt auf deine Bestellung, ab 10 Bildern</p>
			<p>15 % Rabatt auf deine Bestellung, ab 20 Bildern</p>
		</div>
	</div>
</main>

<script lang="ts">
	import { variants } from '$lib/config.js';
	import type { Variant } from '$lib/stores/cart.js';

	export let data;
	let { name } = data.bild;
	let selectedVariant: Variant = 'druck 10x15';
</script>

<div class="flex flex-row justify-between gap-8">
	<div class="relative w-1/2">
		<img src="/images/{name}.jpg" alt="" />
	</div>
	<div class="w-1/2 flex flex-col gap-4">
		<div>Photographie Pflaum</div>
		<div>{name}</div>
		<div>4 €</div>
		<div class="flex flex-row form-control">
			{#each variants as variant}
				<label class="label cursor-pointer btn btn-outline [&>input[checked]]:bg-slate-600">
					<span class="label-text">{variant}</span>
					<input class="hidden" name="variant" type="radio" checked/>
				</label>
			{/each}
		</div>

		<div class="flex flex-col">
			<div>Anzahl</div>
			<div class="flex flex-row gap-4 w-min border rounded-md border-black p-2">
				<button>-</button>
				<div>1</div>
				<button>+</button>
			</div>
		</div>
		<button class="btn">In den Warenkorb legen</button>
		<a class="btn btn-outline" href="/checkout">Jetzt zum Checkout</a>
		<p>10 % Rabatt auf deine Bestellung, ab 10 Bildern</p>
		<p>15 % Rabatt auf deine Bestellung, ab 20 Bildern</p>
	</div>
</div>

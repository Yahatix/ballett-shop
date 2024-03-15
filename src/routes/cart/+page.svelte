<script lang="ts">
	import { cart, priceMap } from '$lib/stores/cart.svelte';
</script>

<main>
	<h1>Cart</h1>

	{#if cart.items.length === 0}
		<p>Your cart is empty.</p>
	{:else}
		<ul>
			{#each cart.items as item}
				<li>
					<span>{item.id}</span>
					<span>${priceMap[item.variant].default}</span>
					<button class="btn" on:click={() => cart.removeItem(item.id)}>Remove</button>
				</li>
			{/each}
		</ul>

		<p>Total: ${cart.subtotal}</p>
	{/if}
</main>

<style>
	/* Add your custom styles here */
</style>

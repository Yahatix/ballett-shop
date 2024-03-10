<script lang="ts">
	import { cart } from '$lib/stores/cart';
</script>

<div class="flex flex-row w-screen h-screen">
	<div class="w-full"></div>
	<div class="bg-gray-500 w-px" />
	<div class="bg-neutral-200 w-full">
		{#each $cart as [name, item]}
			<div class="flex flex-row gap-2">
				<div>{name}</div>
				<div>{item.quantity}</div>
			</div>
		{/each}
	</div>
</div>

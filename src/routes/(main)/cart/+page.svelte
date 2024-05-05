<script lang="ts">
  import { cart, priceMap } from '$lib/stores/cart.svelte';
  let grouped = Object.groupBy(cart.items, ({ id }) => id);
</script>

<main
  class="grid grid-rows-[min-content_auto] px-4 min-h-[calc(100dvh-52px-64px)] max-w-7xl w-full"
  class:place-items-center={cart.items.length === 0}
>
  {#if cart.items.length === 0}
    <p class="p-2 text-center w-full">Ihr Warenkorb ist leer.</p>
  {:else}
    <h1 class="text-2xl text-center p-2 font-semibold">Warenkorb</h1>
    <div
      class="w-full h-min grid gap-2 gap-y-4 grid-cols-[50px_auto_auto_auto] md:grid-cols-[50px_auto_auto_auto_auto_auto]"
    >
      <div class="hidden md:contents">
        <div>Artikel</div>
        <div>Name</div>
        <div>Variante</div>
        <div>Menge</div>
        <div>Summe</div>
        <div></div>
      </div>
      {#each Object.keys(grouped) as key}
        {@const image = grouped[key]}
        {#if image}
          {#each image as imageVariant}
            <img src="/images/{image[0].id}.jpg" alt="" class="max-h-24 w-auto" />
            <div class="md:hidden flex flex-col self-center">
              <div>{image[0].id}</div>
              <div>{imageVariant.variant} ({priceMap[imageVariant.variant].default}€)</div>
            </div>

            <div class="hidden md:block">{image[0].id}</div>
            <div class="hidden md:block">
              {imageVariant.variant} ({priceMap[imageVariant.variant].default}€)
            </div>
            <div class="flex items-center space-x-2">
              <button
                class="btn btn-active btn-xs btn-circle text-center"
                onclick={() => imageVariant.quantity--}>-</button
              >
              <span>{imageVariant.quantity}</span>
              <button
                class="btn btn-active btn-xs btn-circle text-center"
                onclick={() => imageVariant.quantity++}>+</button
              >
            </div>
            <div class="hidden md:block">
              {priceMap[imageVariant.variant].default * imageVariant.quantity}€
            </div>
            <button
              class="flex justify-end self-center"
              onclick={() => cart.removeItem(imageVariant.id)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          {/each}
        {/if}
      {/each}
    </div>
  {/if}
</main>
<div class="sticky bottom-0 border-t p-2 w-full flex justify-between items-center">
  <p class="text-3xl font-semibold">Gesamt: {cart.subtotal}€</p>
  <a class="btn btn-primary" href="/delivery_infos">Zur Kasse</a>
</div>

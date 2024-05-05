<script lang="ts">
  import { cart } from '$lib/stores/cart.svelte';
  import {
    loadStripe,
    type PaymentIntentResult,
    type Stripe,
    type StripeElements
  } from '@stripe/stripe-js';
  import { Elements, PaymentElement } from 'svelte-stripe';
  import { PUBLIC_STRIPE_KEY } from '$env/static/public';
  import { goto } from '$app/navigation';
  import Footer from '$src/routes/(main)/Footer.svelte';
  import Steps from '../Steps.svelte';
    import { page } from '$app/stores';

  const { client_secret = null } = $page.params;

  let stripe: Stripe | null = $state(null);
  let error = null;
  let elements = $state<StripeElements>();
  let processing = $state(false);

  $effect(() => {
    (async () => {
      stripe = await loadStripe(PUBLIC_STRIPE_KEY);
    })();
  });

  async function createPaymentIntent() {
    const response = await fetch('/create-payment-intent', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({})
    });
    const { clientSecret } = await response.json();

    return clientSecret;
  }

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    // avoid processing duplicates
    if (!stripe || processing) return;

    processing = true;

    // confirm payment with stripe
    const result: PaymentIntentResult = await stripe.confirmPayment({
      elements,
      redirect: 'if_required'
    });

    // log results, for debugging
    console.log({ result });

    if (result.error) {
      // payment failed, notify user
      error = result.error;
      processing = false;
    } else {
      // payment succeeded, redirect to "thank you" page
      goto('/thank-you');
    }
  }
</script>

<main class="flex flex-col px-4 min-h-[calc(100dvh-52px)] max-w-7xl w-full space-y-4">
  <Steps step={2} />
  <div class="h-min w-full space-y-4">
    {#each cart.items as item}
      <div class="flex flex-row space-y-4">
        <img src="/images/{item.id}.jpg" alt="" class="h-24" />
        <div>{item.id}</div>
        <div>{item.quantity}</div>
      </div>
    {/each}
  </div>
  <div class="w-full h-min">
    {#if stripe && client_secret}
      <form onsubmit={submit} class="flex flex-col space-y-4">
        <Elements {stripe} clientSecret={client_secret} bind:elements theme="night" locale="de">
          <PaymentElement />
        </Elements>

        <button class="btn btn-primary" type="submit">Jetzt kaufen</button>
      </form>
    {/if}
  </div>
</main>

<Footer />

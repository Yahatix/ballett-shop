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

	let stripe: Stripe | null = $state(null);
	let clientSecret = $state<string>();
	let error = null;
	let elements = $state<StripeElements>();
	let processing = $state(false);

	$effect(() => {
		(async () => {
			stripe = await loadStripe(PUBLIC_STRIPE_KEY);
			clientSecret = await createPaymentIntent()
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

<div class="flex flex-row w-screen h-screen">
	<div class="">
		{#each $cart as [name, item]}
			<div class="flex flex-row gap-2">
				<div>{name}</div>
				<div>{item.quantity}</div>
			</div>
		{/each}
	</div>
	<div class="bg-gray-500 w-px" />
	{#if stripe && clientSecret}
		<form onsubmit={submit}>
			<Elements {stripe} {clientSecret} bind:elements>
				<PaymentElement />
			</Elements>

			<button>Pay</button>
		</form>
	{/if}
</div>

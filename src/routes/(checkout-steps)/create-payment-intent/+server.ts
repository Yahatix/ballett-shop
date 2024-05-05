import Stripe from 'stripe';
import { SECRET_STRIPE_KEY } from '$env/static/private';
import { json } from '@sveltejs/kit';

// initialize Stripe
const stripe = new Stripe(SECRET_STRIPE_KEY);

// handle POST /create-payment-intent
export async function POST() {
	// create the payment intent
	const paymentIntent = await stripe.paymentIntents.create({
		amount: 20_00,
		// note, for some EU-only payment methods it must be EUR
		currency: 'eur',
		// specify what payment methods are allowed
		// can be card, sepa_debit, ideal, etc...
		automatic_payment_methods: {
			enabled: true
		},
		metadata: {
			Bilder: ['Image 1', 'Image 2'].sort().join(','),
			'Vorname Kind': 'Tim Jonas',
			'Nachname Kind': 'Pflaum',
			Balletlehrerin: 'Test',
			Abholurzeit: 'Dienstag 14:00'
		}
	});

	// return the clientSecret to the client

	return json({
		clientSecret: paymentIntent.client_secret
	});
}

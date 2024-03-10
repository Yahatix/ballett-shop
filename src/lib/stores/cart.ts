import { derived, writable } from 'svelte/store';

export type Variant = 'digital' | 'druck 10x15' | 'druck 13x19' | 'druck 20x30';

interface CartItem {
	id: string;
	quantity: number;
	variant: Variant
}

export const cart = writable<Map<string, CartItem>>(
	new Map([
		['a', { id: 'a', quantity: 2, variant: 'digital' }],
		['b', { id: 'b', quantity: 3, variant: 'druck 10x15' }]
	])
);

export const digitalItems = derived(cart, ($cart) => {
	return [...$cart].filter((item) => item[1].variant === 'digital');
});

export const printItems = derived(cart, ($cart) => {
	return [...$cart].filter((item) => item[1].variant !== 'digital');
});

const priceMap = {
	digital: {
		default: 4,
		'>10': 3,
		'>20': 2
	},
	'druck 10x13': {
		default: 2,
		'>10': 1.5,
		'>20': 1
	},
	'druck 13x18': {
		default: 3,
		'>10': 2.5,
		'>20': 2
	},
	'druck 20x30': {
		default: 5,
		'>10': 4.5,
		'>20': 4
	}
} as const;

// export const totalPrice = derived(cart, ($cart) => {
//     const itemsPerVariant = [...$cart].reduce((acc, item) => {
//         const variant = item[1].variant
//         const quantity = item[1].quantity
//         const currentQuantity = acc.get(variant) || 0
//         acc.set(variant, currentQuantity + quantity)
//         return acc
//     }, new Map<CartItem["variant"], number>())

//     return [...itemsPerVariant].reduce((item, acc) => {

//         return [...$cart].reduce((item, acc) => {
//             const price = priceMap[acc[1].variant]
//             return acc[1].quantity * price + item
//         }, 0)
//     })
// })

export const totalItems = derived(cart, ($cart) => {
	return [...$cart].reduce((acc, item) => {
		return acc + item[1].quantity;
	}, 0);
});

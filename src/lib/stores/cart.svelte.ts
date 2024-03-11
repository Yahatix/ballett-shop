export enum Variant {
	Digital = 'digital',
	Druck_S = 'druck 10x15',
	Druck_M = 'druck 13x19',
	Druck_L = 'druck 20x30'
}

interface CartItem {
	id: string;
	quantity: number;
	variant: Variant;
}

export const priceMap = {
	digital: {
		default: 4,
		'>10': 3,
		'>20': 2
	},
	'druck 10x15': {
		default: 2,
		'>10': 1.5,
		'>20': 1
	},
	'druck 13x19': {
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

class Cart {
	items: CartItem[] = $state([]);
	digitalItems = $derived(this.items.filter((item) => item.variant === Variant.Digital));
	printItems = $derived(this.items.filter((item) => item.variant !== Variant.Digital));
	totalItems = $derived(this.items.reduce((acc, item) => acc + item.quantity, 0));
	subtotal = $derived(
		this.items.reduce((acc, item) => {
			const price = priceMap[item.variant];
			return acc + item.quantity * price.default;
		}, 0)
	);

	addItem(item: CartItem) {
		this.items.push(item);
	}
	removeItem(id: string) {
		this.items = this.items.filter((item) => item.id !== id);
	}
}

export const cart = new Cart();

// export const cart = $state<CartItem[]>([
// 	{ id: 'a', quantity: 2, variant: 'digital' },
// 	{ id: 'b', quantity: 3, variant: 'druck 10x15' }
// ]);

// const digitalItems = $derived(cart.filter((item) => item.variant === 'digital'));
// export const getDigitalItems = () => digitalItems;
// const printItems = $derived(cart.filter((item) => item.variant !== 'digital'));
// export const getPrintItems = () => printItems;

// const priceMap = {
// 	digital: {
// 		default: 4,
// 		'>10': 3,
// 		'>20': 2
// 	},
// 	'druck 10x13': {
// 		default: 2,
// 		'>10': 1.5,
// 		'>20': 1
// 	},
// 	'druck 13x18': {
// 		default: 3,
// 		'>10': 2.5,
// 		'>20': 2
// 	},
// 	'druck 20x30': {
// 		default: 5,
// 		'>10': 4.5,
// 		'>20': 4
// 	}
// } as const;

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

// const totalItems = $derived(
// 	cart.reduce((acc, item) => {
// 		return acc + item.quantity;
// 	}, 0)
// );
// export const getTotalItems = () => totalItems;

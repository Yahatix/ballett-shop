export enum Variant {
	Digital = 'digital',
	Druck_S = 'druck 10x15',
	Druck_M = 'druck 13x19',
	Druck_L = 'druck 20x30'
}

export interface CartItem {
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
		default: 4,
		'>10': 1.5,
		'>20': 1
	},
	'druck 13x19': {
		default: 4.5,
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
	constructor() {
		if (typeof localStorage === 'undefined') return;
		const savedCart = localStorage?.getItem('cart') || '[]';
		if (savedCart) this.items = JSON.parse(savedCart);
	}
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
	updateLocalStorage() {
		localStorage.setItem('cart', JSON.stringify(cart.items));
	}
	addItem(item: CartItem) {
		let cartItem = this.items.find((i) => i.id == item.id && item.variant == i.variant);
		if (cartItem) {
			cartItem.quantity = cartItem.quantity + 1;
		} else {
			this.items.push(item);
		}
		this.updateLocalStorage();
	}
	removeItem(id: string) {
		this.items = this.items.filter((item) => item.id !== id);
		this.updateLocalStorage();
	}
}

export const cart = new Cart();

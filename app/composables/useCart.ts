export interface Product {
	id: string;
	title: string;
	description?: string;
	img?: string;
	price: number;
	rating: number;
	line: string;
}

export interface CartItem extends Product {
	quantity: number;
}

export const useCart = () => {
	const items = useState<CartItem[]>("cart-items", () => []);

	const total = computed(() =>
		items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
	);

	const itemCount = computed(() =>
		items.value.reduce((sum, item) => sum + item.quantity, 0),
	);

	function addItem(product: Product) {
		const existing = items.value.find((i) => i.id === product.id);
		if (existing) {
			existing.quantity++;
		} else {
			items.value.push({ ...product, quantity: 1 });
		}
	}

	function removeItem(id: string) {
		items.value = items.value.filter((i) => i.id !== id);
	}

	function updateQuantity(id: string, quantity: number) {
		const item = items.value.find((i) => i.id === id);

		if (item) {
			item.quantity = Math.max(1, quantity);
		}
	}

	return { items, total, itemCount, addItem, removeItem, updateQuantity };
};

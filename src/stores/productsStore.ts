import { defineStore } from 'pinia'
import catalogList from '../data/products'

export interface Product {
	id: number
	title: string
	description: string
	size: string
	material: string
	price: number
	slides: string[]
	qty: number
	inCart: boolean
}

const STORAGE_KEY = 'professor-e-products'
const PURCHASES_KEY = 'professor-e-purchases'

function getInitialProducts(): Product[] {
	try {
		const saved = localStorage.getItem(STORAGE_KEY)
		if (saved) {
			const parsed = JSON.parse(saved)
			if (Array.isArray(parsed) && parsed.length > 0) return parsed
		}
	} catch (_) {}
	const list = catalogList as Product[]
	return JSON.parse(JSON.stringify(list.filter((p: Product) => p.id !== 0 && p.id !== 27 && p.title !== '')))
}

function getInitialPurchases(): Product[][] {
	try {
		const saved = localStorage.getItem(PURCHASES_KEY)
		if (saved) {
			const parsed = JSON.parse(saved)
			if (Array.isArray(parsed)) return parsed
		}
	} catch (_) {}
	return []
}

export const useProductsStore = defineStore('products', {
	state: () => ({
		products: getInitialProducts() as Product[],
		purchases: getInitialPurchases() as Product[][],
	}),
	actions: {
		persistProducts() {
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(this.products))
			} catch (_) {}
		},
		persistPurchases() {
			try {
				localStorage.setItem(PURCHASES_KEY, JSON.stringify(this.purchases))
			} catch (_) {}
		},
		getProducts(): Product[] {
			return this.products
		},
		getProduct(id: number): Product | undefined {
			return this.products.find((p) => p.id === Number(id))
		},
		getCartItems(): Product[] {
			return this.products.filter((p) => p.inCart)
		},
		getPurchases(): Product[][] {
			return [...this.purchases].reverse()
		},
		setInCart(id: number, inCart: boolean) {
			const p = this.products.find((x) => x.id === Number(id))
			if (p) {
				p.inCart = inCart
				this.persistProducts()
			}
		},
		setQty(id: number, qty: number) {
			const p = this.products.find((x) => x.id === Number(id))
			if (p) {
				p.qty = Math.max(1, qty)
				this.persistProducts()
			}
		},
		removeFromCart(id: number) {
			this.setInCart(id, false)
		},
		addPurchase(items: Product[]) {
			const snapshot = items.map((p) => ({ ...p, qty: p.qty }))
			this.purchases.push(snapshot)
			items.forEach((p) => {
				const found = this.products.find((x) => x.id === p.id)
				if (found) {
					found.inCart = false
					found.qty = 1
				}
			})
			this.persistProducts()
			this.persistPurchases()
		},
		addProduct(product: Omit<Product, 'id'>) {
			const maxId = Math.max(0, ...this.products.map((p) => p.id))
			const newProduct: Product = {
				...product,
				id: maxId + 1,
				slides: product.slides || [''],
				qty: 1,
				inCart: false,
			}
			this.products.push(newProduct)
			this.persistProducts()
		},
	},
})

export const LOCAL_SIZES = [
	{ size_id: 1, name: 'S' },
	{ size_id: 2, name: 'M' },
	{ size_id: 3, name: 'L' },
	{ size_id: 4, name: 'XL' },
	{ size_id: 5, name: 'M / L' },
]

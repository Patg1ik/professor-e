import { createRouter, createWebHistory } from 'vue-router'
import AdminPage from '../pages/AdminPage.vue'
import CartPage from '../pages/CartPage.vue'
import MainPage from '../pages/MainPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'
import PresentationPage from '../pages/PresentationPage.vue'
import ProductPage from '../pages/ProductPage.vue'
import PurchasesPage from '../pages/PurchasesPage.vue'

interface Routes {
	name: string
	path: string
	component: any
	beforeEnter: any
}

const routes: Routes[] | any = [
	{
		name: 'PresentationPage',
		path: '/',
		component: PresentationPage,
	},
	{
		name: 'MainPage',
		path: '/main',
		component: MainPage,
	},
	{
		name: 'ProductPage',
		path: '/product/:id',
		component: ProductPage,
	},
	{
		name: 'CartPage',
		path: '/cart',
		component: CartPage,
	},
	{
		name: 'PurchasesPage',
		path: '/purchases',
		component: PurchasesPage,
	},
	{
		name: 'NotFoundPage',
		path: '/:catchAll(.*)',
		component: NotFoundPage,
	},
	{
		name: 'AdminPage',
		path: '/admin',
		component: AdminPage,
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})
export default router

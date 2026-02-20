import { defineStore } from 'pinia';

interface catalog {
	id: number;
	title: string;
	description: string;
	size: string;
	material: string;
	price: number;
	slides: Array<string>;
	qty: number;
	inCart: boolean;
	increment: any;
	decrement: any;
}

export const useStore = defineStore('cart', {
	state: () => {
		return {
			cartList: [
				{
					id: 1,
					title: 'Forgotten Materials｜E Parka',
					description:
						'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
					size: 'M / L',
					material: '- 100% Кролик',
					price: 1850,
					slides: ['/images/main-catalog/catalog1.jpg'],
					qty: 1,
					inCart: true,
					increment: function () {
						this.qty++;
					},
					decrement: function () {
						if (this.qty > 1) {
							this.qty--;
						}
					},
				},
				{
					id: 2,
					title: 'Forgotten Materials｜E Parka',
					description:
						'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
					size: 'M / L',
					material: '- 100% Кролик',
					price: 2850,
					slides: [
						'/images/main-catalog/catalog2.jpg',
						'/images/product-page/img2.png',
						'/images/product-page/img3.png',
						'/images/product-page/img4.png',
						'/images/product-page/img5.png',
					],
					qty: 1,
					inCart: false,
					increment: function () {
						this.qty++;
					},
					decrement: function () {
						if (this.qty > 1) {
							this.qty--;
						}
					},
				},
			] as catalog[],
		};
	},
});

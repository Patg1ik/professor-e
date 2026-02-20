interface catalog {
	id: number;
	title: string;
	description: string;
	size: string;
	material: string;
	price: number;
	src: string;
	qty: number;
	inCart: boolean;
}

const catalogList: catalog[] | any = [
	{
		id: 0,
		title: '',
		description: '',
		size: '',
		material: '',
		price: 0,
		slides: [''],
		qty: 0,
		inCart: false,
	},
	{
		id: 1,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 1850.0,
		slides: ['/images/main-catalog/catalog1.jpg'],
		qty: 1,
		inCart: true,
	},
	{
		id: 2,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 2850.0,
		slides: [
			'/images/main-catalog/catalog2.jpg',
			'/images/product-page/img2.png',
			'/images/product-page/img3.png',
			'/images/product-page/img4.png',
			'/images/product-page/img5.png',
		],
		qty: 1,
		inCart: false,
	},
	{
		id: 3,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 3850.0,
		slides: ['/images/main-catalog/catalog3.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 4,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 4850.0,
		slides: ['/images/main-catalog/catalog4.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 5,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 5850.0,
		slides: ['/images/main-catalog/catalog5.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 6,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 6850.0,
		slides: ['/images/main-catalog/catalog6.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 7,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 7850.0,
		slides: ['/images/main-catalog/catalog7.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 8,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 8850.0,
		slides: ['/images/main-catalog/catalog8.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 9,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 9850.0,
		slides: ['/images/main-catalog/catalog9.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 10,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 10850.0,
		slides: ['/images/main-catalog/catalog10.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 11,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 11850.0,
		slides: ['/images/main-catalog/catalog11.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 12,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 12850.0,
		slides: ['/images/main-catalog/catalog12.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 13,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 13850.0,
		slides: ['/images/main-catalog/catalog13.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 14,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 14850.0,
		slides: ['/images/main-catalog/catalog14.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 15,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 15850.0,
		slides: ['/images/main-catalog/catalog15.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 16,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 16850.0,
		slides: ['/images/main-catalog/catalog16.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 17,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 17850.0,
		slides: ['/images/main-catalog/catalog17.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 18,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 18850.0,
		slides: ['/images/main-catalog/catalog18.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 19,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 19850.0,
		slides: ['/images/main-catalog/catalog19.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 20,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 20850.0,
		slides: ['/images/main-catalog/catalog20.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 21,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 21850.0,
		slides: ['/images/main-catalog/catalog21.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 22,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 22850.0,
		slides: ['/images/main-catalog/catalog22.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 23,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 23850.0,
		slides: ['/images/main-catalog/catalog23.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 24,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 24850.0,
		slides: ['/images/main-catalog/catalog24.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 25,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 25850.0,
		slides: ['/images/main-catalog/catalog25.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 26,
		title: 'Forgotten Materials｜E Parka',
		description:
			'Треугольная шляпа x профессора.Электронная фетровая шляпа. Произведенная компанией Triangles Hat из Японии с элементами Professor.E, каждая из них отличается ручной работой.',
		size: 'M / L',
		material: '- 100% Кролик',
		price: 26850.0,
		slides: ['/images/main-catalog/catalog26.jpg'],
		qty: 1,
		inCart: false,
	},
	{
		id: 27,
		title: '',
		description: '',
		size: '',
		material: '',
		price: 0,
		slides: [''],
		qty: 0,
		inCart: false,
	},
];

export default catalogList;

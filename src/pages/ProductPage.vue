<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import FooterShop from '../components/FooterShop.vue'
import HeaderShop from '../components/HeaderShop.vue'
import { useProductsStore } from '../stores/productsStore'

const route = useRoute()
const store = useProductsStore()
const currentSlide = ref(0)

const product = computed(() => {
	const p = store.getProduct(Number(route.params.id))
	if (!p) return null
	return {
		...p,
		images: p.slides.map((path) => ({ path })),
		notes: [] as { text: string }[],
		sizes: [{ name: p.size }],
		materials: [{ name: p.material }],
	}
})

const products = computed(() => store.getProducts())
const prevProduct = computed(() => store.getProduct(Number(route.params.id) - 1))
const nextProduct = computed(() => store.getProduct(Number(route.params.id) + 1))

function slideTo(val: number) {
	currentSlide.value = val
}

function addToCart() {
	const id = Number(route.params.id)
	if (!isNaN(id)) store.setInCart(id, true)
}
</script>

<template>
	<div class="wrapper">
		<header-shop />
		<main>
			<section class="hero" v-if="product">
				<Carousel
					:itemsToShow="3.95"
					:wrapAround="true"
					:transition="500"
					:autoplay="5000"
					class="desktop-carousel"
				>
					<Slide v-for="(slide, index) in product.images" :key="index">
						<div
							class="hero__image"
							:style="{
								'background-image': 'url(' + slide.path + ')',
							}"
						></div>
					</Slide>
					<template #addons>
						<Navigation />
					</template>
				</Carousel>

				<div class="mobile-carousel">
					<Carousel
						id="gallery"
						:items-to-show="1"
						:wrap-around="false"
						v-model="currentSlide"
						:autoplay="5000"
					>
						<Slide v-for="(slide, index) in product.images" :key="index">
							<img :src="slide.path" class="hero__image" />
						</Slide>
					</Carousel>

					<Carousel
						id="thumbnails"
						:items-to-show="4"
						:wrap-around="true"
						v-model="currentSlide"
						ref="carousel"
						:autoplay="5000"
					>
						<Slide v-for="(slide, index) in product.slides" :key="index">
							<img
								:src="slide"
								@click="slideTo(index)"
								class="mobile-hero__image"
							/>
						</Slide>
					</Carousel>
				</div>
			</section>
			<section class="description" v-if="product">
				<div class="container">
					<div class="description__inner section-inner flex">
						<div class="description__left section-left">
							<h1 class="description__title">
								{{ product.title }}
							</h1>
							<span class="description__price">${{ product.price }}.00</span>
						</div>

						<div class="description__middle section-middle">
							<div class="description__text">
								<p class="description__info">
									{{ product.description }}
								</p>
								<p
									class="description__info"
									v-for="(item, index) in product.notes"
									:key="index"
								>
									* {{ item.text }}
								</p>
							</div>
							<div class="description__size description__block">
								<h5 class="size__title middle-title">Размер</h5>
								<p
									class="size__descr middle-descr"
									v-for="(item, index) in product.sizes"
									:key="index"
								>
									{{ item.name }}
								</p>
							</div>
							<div class="description__material description__block">
								<h5 class="material__title middle-title">Материал</h5>
								<p
									class="material__descr middle-descr"
									v-for="(m, index) in product.materials"
									:key="index"
								>
									{{ m.name }}
								</p>
							</div>
							<div class="description__size-table description__block">
								<h5 class="size-table__title middle-title">Таблица размеров</h5>
								<ul class="size-table__list">
									<li class="size-table__item middle-descr">
										M: обхват головы 57-58 см (регулируется)
									</li>
									<li class="size-table__item middle-descr">
										L: обхват головы 59-60 см (регулируется)
									</li>
								</ul>
							</div>
						</div>

						<div class="description__right section-right">
							<button
								v-if="!product.inCart"
								class="description__btn btn-reset btn"
								@click="addToCart()"
							>
								Добавить в корзину
							</button>
							<button
								v-else
								class="description__btn btn-reset btn-disable"
								unselectable="on"
							>
								Товар уже в корзине
							</button>
						</div>
					</div>
				</div>
			</section>
			<section class="others" v-if="product && products.length">
				<div class="container">
					<div class="others__inner section-inner flex">
						<div class="others__left section-left">
							<h2 class="others__title section-title">
								Другие <br />
								товары
							</h2>
						</div>
						<div class="others__block">
							<div class="others__middle section-middle">
								<div class="others__item" v-if="prevProduct">
									<router-link
										:to="`/product/${prevProduct.id}`"
										class="others__link"
									>
										<div
											class="others__image others__image1"
											:style="{
												'background-image':
													'url(' + prevProduct.slides[0] + ')',
											}"
										></div>
										<span class="others__descr">Предыдущая страница</span>
									</router-link>
								</div>
							</div>
							<div class="others__right section-right">
								<div class="others__item" v-if="nextProduct">
									<router-link
										:to="`/product/${nextProduct.id}`"
										class="others__link"
									>
										<div
											class="others__image others__image2"
											:style="{
												'background-image':
													'url(' + nextProduct.slides[0] + ')',
											}"
										></div>
										<span class="others__descr">Далее</span>
									</router-link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</main>
		<footer-shop />
	</div>
</template>

<style scoped lang="scss">
// glob
.section-inner {
	justify-content: space-between;
	gap: 60px;
}

.section-left {
	width: 100%;
	max-width: 400px;
}

.section-middle {
	width: 100%;
}

.section-right {
	width: 100%;
	max-width: 440px;
}

// hero
.hero {
	padding: 20px 0 0 0;
	border-bottom: 1px solid #6a6a6a;
	margin-bottom: 20px;

	.hero__image {
		width: 100%;
		min-height: 600px;
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
	}

	.mobile-carousel {
		display: none;
	}

	.mobile-hero__image {
		height: 100%;
	}

	.carousel__slide {
		padding: 5px;
	}

	.carousel__viewport {
		perspective: 2000px;
	}

	.carousel__track {
		transform-style: preserve-3d;
	}

	.carousel__slide--sliding {
		transition: 0.5s;
	}

	.carousel__slide {
		opacity: 0.9;
		transform: rotateY(15deg) scale(0.66);
	}

	.carousel__slide--prev {
		opacity: 1;
		transform: rotateY(-10deg) scale(0.8);
	}

	.carousel__slide--next {
		opacity: 1;
		transform: rotateY(10deg) scale(0.8);
	}

	.carousel__slide--active {
		opacity: 1;
		transform: rotateY(0) scale(1);
	}
}

// description
.description {
	&__title {
		color: #fff;
		font-size: 24px;
		font-style: normal;
		font-weight: 500;
		line-height: 28px; /* 116.667% */
		letter-spacing: -0.5px;
		margin-bottom: 10px;
	}

	&__price {
		color: #fff;
		font-size: 24px;
		font-style: normal;
		font-weight: 400;
		line-height: 18px; /* 75% */
		letter-spacing: -0.5px;
	}

	&__middle {
		.middle {
			&-title {
				color: #fff;
				font-size: 20px;
				font-style: normal;
				font-weight: 400;
				line-height: 28px; /* 140% */
				letter-spacing: -0.5px;
			}

			&-descr {
				color: #fff;
				font-size: 18px;
				font-style: normal;
				font-weight: 400;
				line-height: 18px; /* 100% */
				letter-spacing: -0.5px;
			}
		}
	}

	&__block {
		margin-bottom: 26px;
	}

	&__text {
		margin-bottom: 30px;
	}

	&__info {
		color: #fff;
		font-size: 18px;
		font-style: normal;
		font-weight: 400;
		line-height: 18px; /* 100% */
		letter-spacing: 0.4px;
		margin-bottom: 20px;
	}
}

// others
.others {
	&__item {
		max-width: 180px;

		&:hover {
			cursor: pointer;
		}
	}

	&__block {
		display: contents;
		width: 100%;
	}

	&__image {
		background-repeat: no-repeat;
		background-position: center;
		background-size: cover;
		width: 100%;
		max-width: 180px;
		height: 260px;
		margin-bottom: 10px;

		&1 {
			background-image: url('/images/product-page/other1.png');
		}

		&2 {
			background-image: url('/images/product-page/other2.png');
		}
	}

	&__descr {
		color: #fff;
		font-size: 22px;
		font-style: normal;
		font-weight: 400;
		line-height: 28px; /* 127.273% */
		letter-spacing: -0.5px;
	}
}

@media screen and (max-width: 1023px) {
	.hero {
		.desktop-carousel {
			display: none;
		}

		.mobile-carousel {
			display: block;
		}
	}
}

@media screen and (max-width: 767px) {
	.section-inner {
		flex-direction: column;
		gap: 20px;
	}
	.description {
		&__left {
			order: -2;
		}

		&__right {
			order: -1;
			margin-bottom: 20px;
			max-width: unset;

			.btn {
				max-width: unset;
			}
		}

		&__middle {
			order: 0;
		}
	}

	.others {
		&__left {
			max-width: unset;
		}

		&__block {
			display: flex;
			justify-content: space-between;
			gap: 10px;
		}

		&__middle,
		&__right {
			max-width: 180px;
		}
	}
}

@media screen and (max-width: 399px) {
	.others {
		&__image {
			height: 240px;
		}
	}
}

@media screen and (max-width: 350px) {
	.others {
		&__image {
			height: 200px;
		}
	}
}
</style>

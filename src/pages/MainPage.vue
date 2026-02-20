<script setup lang="ts">
import { computed } from 'vue'
import FooterShop from '../components/FooterShop.vue'
import HeaderShop from '../components/HeaderShop.vue'
import { useProductsStore } from '../stores/productsStore'

const store = useProductsStore()
const products = computed(() => store.getProducts())
</script>

<template>
	<div class="wrapper">
		<header-shop :products="products" />
		<main>
			<section class="hero">
				<img src="/images/main-page-img.jpg" class="hero__img" />
			</section>

			<section class="catalog">
				<div class="container">
					<h2 class="catalog__title">Новинки</h2>
					<ul class="catalog__top grid">
						<li
							class="catalog__item"
							v-for="item in products.slice(0, 4)"
							:key="item.id"
						>
							<router-link :to="'/product/' + item.id">
								<img
									:src="item.slides[0]"
									class="catalog__img"
								/>
								<h5 class="catalog__name">{{ item.title }}</h5>
								<span class="catalog__price">${{ item.price }}.00</span>
							</router-link>
						</li>
					</ul>

					<ul class="catalog__list grid">
						<li
							class="catalog__item"
							v-for="item in products.slice(4)"
							:key="item.id"
						>
							<router-link :to="'/product/' + item.id">
								<img :src="item.slides[0]" class="catalog__img" />
								<h5 class="catalog__name">{{ item.title }}</h5>
								<span class="catalog__price">${{ item.price }}.00</span>
							</router-link>
						</li>
					</ul>

					<ul class="catalog__mobile">
						<li
							class="catalog__item"
							v-for="item in products"
							:key="item.id"
						>
							<router-link :to="'/product/' + item.id">
								<img :src="item.slides[0]" class="catalog__img" />
								<h5 class="catalog__name">{{ item.title }}</h5>
								<span class="catalog__price">${{ item.price }}.00</span>
							</router-link>
						</li>
					</ul>
				</div>
			</section>
		</main>
		<footer-shop />
	</div>
</template>

<style scoped lang="scss">
// hero
.hero {
	margin-bottom: 100px;

	&__img {
		width: 100%;
	}
}

// catalog
.catalog {
	&__title {
		color: #fff;
		font-size: 24px;
		font-style: normal;
		font-weight: 500;
		line-height: 20px; /* 83.333% */
		letter-spacing: 0.4px;
		margin-bottom: 20px;
	}

	&__top,
	&__list {
		grid-template-columns: repeat(4, 1fr);
		gap: 80px 40px;
	}

	&__top {
		margin-bottom: 80px;
	}

	&__list {
		.catalog__item {
			&:nth-child(2n) {
				margin-top: 30px;
			}
		}
	}

	&__img {
		width: 100%;
		margin-bottom: 10px;
	}

	&__name {
		color: #fff;
		font-family: 'CormorantGaramond';
		font-size: 14px;
		font-style: normal;
		font-weight: 400;
		line-height: 18px; /* 128.571% */
		letter-spacing: -0.5px;
		margin-bottom: 5px;
	}

	&__price {
		color: #fff;
		font-family: 'CormorantGaramond';
		font-size: 16px;
		font-style: normal;
		font-weight: 400;
		line-height: 18px; /* 112.5% */
		letter-spacing: -0.5px;
	}

	&__mobile {
		display: none;
	}
}

// footer
.footer {
	padding: 160px 0 140px 0;

	&__list {
		grid-template-columns: repeat(4, 1fr);
		gap: 40px;
	}
}

@media screen and (max-width: 767px) {
	.catalog {
		&__top,
		&__list {
			display: none;
		}

		&__mobile {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			gap: 10px;
		}
	}
}

@media screen and (max-width: 374px) {
	.catalog {
		&__mobile {
			grid-template-columns: repeat(1, 1fr);
		}
	}
}
</style>

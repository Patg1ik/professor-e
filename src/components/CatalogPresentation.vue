<script setup lang="ts">
import { ref } from 'vue';
import { Carousel, Slide } from 'vue3-carousel';

const catalogList = [
	'/images/catalog-item1.jpg',
	'/images/catalog-item1.jpg',
	'/images/catalog-item1.jpg',
	'/images/catalog-item1.jpg',
	'/images/catalog-item1.jpg',
	'/images/catalog-item1.jpg',
];

const currentSlide = ref(0);

function slideTo(val: any) {
	currentSlide.value = val;
}

const breakpoints = {
	0: {
		itemsToShow: 1,
	},
	768: {
		itemsToShow: 3,
	},
};
</script>

<template>
	<section class="catalog section-offset">
		<div class="container">
			<div class="catalog__inner">
				<h2 class="catalog__title section-title">
					<img src="/images/logo1.svg" class="catalog__logo" />
				</h2>
				<div class="catalog__content flex">
					<Carousel
						:breakpoints="breakpoints"
						:wrapAround="true"
						:transition="500"
						v-model="currentSlide"
					>
						<Slide v-for="(slide, index) in catalogList" :key="index">
							<img
								:src="slide"
								class="carousel__item"
								@click="slideTo(index)"
							/>
						</Slide>
					</Carousel>
					<router-link to="/main" class="catalog__btn btn-reset btn">
						Перейти в магазин
					</router-link>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
// catalog
.catalog {
	box-sizing: content-box;

	.container {
		height: 100%;
	}

	&__inner {
		height: 100%;
		padding: 0 140px 0 0;
	}

	&__content {
		height: 100%;
		flex-direction: column;
		align-items: center;
		gap: 20px;
	}
}

@media screen and (max-width: 1439px) {
	.container {
		width: clamp(320px, 100%, 1024px);
	}
	.catalog {
		&__inner {
			padding: 0;
		}

		&__list {
			gap: 30px;
		}
	}
}

@media screen and (max-width: 819px) {
	.section-title {
		float: none;
	}
}
</style>

<style>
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
	opacity: 0;
	transform: rotateY(-20deg) scale(0.9);
}

.carousel__slide--active ~ .carousel__slide {
	transform: rotateY(20deg) scale(0.9);
}

.carousel__slide--prev {
	opacity: 0.4;
	transform: rotateY(-10deg) scale(0.6) !important;
}

.carousel__slide--next {
	opacity: 0.4;
	transform: rotateY(10deg) scale(0.7) !important;
}

.carousel__slide--active {
	opacity: 1;
	transform: rotateY(0) scale(1.1);
}

@media screen and (max-width: 767px) {
	.carousel__slide--prev,
	.carousel__slide--next {
		opacity: 0.4;
		transform: rotateY(0deg) scale(0.8) !important;
	}
}
</style>

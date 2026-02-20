<script setup lang="ts">
import { computed } from 'vue'
import FooterShop from '../components/FooterShop.vue'
import HeaderShop from '../components/HeaderShop.vue'
import { useProductsStore } from '../stores/productsStore'
import router from '../router'

const store = useProductsStore()
const products = computed(() => store.getCartItems())

function decrement(product: { id: number; qty: number }) {
	if (product.qty > 1) store.setQty(product.id, product.qty - 1)
}

function increment(product: { id: number; qty: number }) {
	store.setQty(product.id, product.qty + 1)
}

function deleteProduct(product: { id: number }) {
	store.removeFromCart(product.id)
}

function buyProducts() {
	const items = store.getCartItems()
	if (items.length === 0) return
	store.addPurchase(items)
	router.push('/purchases')
}
</script>

<template>
	<header-shop></header-shop>
	<main>
		<section class="hero">
			<div class="container">
				<div class="hero__inner">
					<h2 class="hero__title section-title">Ваша корзина</h2>
					<ul class="hero__list flex">
						<li
							v-for="product in products"
							:key="product.id"
							class="hero__item section-inner flex"
						>
							<router-link
								:to="`/product/${product.id}`"
								style="display: contents"
							>
								<div class="hero__left section-left flex">
									<img :src="product.slides[0]" class="hero__img" />
								</div>
								<div class="hero__block">
									<div class="hero__middle section-middle">
										<h4 class="hero__name">
											{{ product.title }}
										</h4>
										<span class="hero__price">
											${{ product.price * product.qty }}.00
										</span>
									</div>
								</div>
							</router-link>
							<div class="hero__right section-right flex">
								<button
									@click="deleteProduct(product)"
									class="btn-reset hero__delete"
								>
									<svg
										width="22"
										height="22"
										viewBox="0 0 22 22"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M17.3642 17.3639L4.63623 4.63599"
											stroke="white"
											stroke-width="2"
											stroke-linecap="square"
											stroke-linejoin="round"
										/>
										<path
											d="M4.63585 17.3639L17.3638 4.63599"
											stroke="white"
											stroke-width="2"
											stroke-linecap="square"
											stroke-linejoin="round"
										/>
									</svg>
								</button>

								<div class="hero__count flex">
									<button @click="decrement(product)">-</button>
									<span>
										{{ product.qty }}
									</span>
									<button @click="increment(product)">+</button>
								</div>
							</div>
						</li>
					</ul>
				</div>
			</div>
		</section>
		<section class="payment">
			<div class="container">
				<div class="payment__inner section-inner flex">
					<div class="payment__left section-left flex">
						<h2 class="payment__title section-title">К оплате</h2>
					</div>
					<div class="payment__middle section-middle"></div>
					<div class="payment__right section-right flex">
						<span
							>${{ products.reduce((a, b) => a + b.price * b.qty, 0) }}.00</span
						>
					</div>
				</div>
			</div>
		</section>
		<section class="comment">
			<div class="container">
				<div class="comment__inner section-inner flex">
					<div class="comment__left section-left"></div>
					<div class="comment__middle section-middle">
						<h5 class="comment__title">Комментарий для продавца</h5>
						<textarea name="" id="" class="comment__textarea"></textarea>
					</div>
					<div class="comment__right section-right"></div>
				</div>
			</div>
		</section>
		<section class="pay">
			<div class="container">
				<button class="pay__btn btn-reset btn" @click="buyProducts()">Оплатить</button>
				<div class="pay__inner section-inner flex">
					<div class="pay__left section-left"></div>
					<div class="pay__middle section-middle">
						<div class="pay__descr">
							Цена не включает доставку, которая применяется при оформлении
							заказа
						</div>
					</div>
					<div class="pay__right section-right"></div>
				</div>
			</div>
		</section>
	</main>
	<footer-shop />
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
	border-bottom: 1px solid #404040;
	padding: 120px 0 20px 0;

	&__title {
		float: none;
		margin-bottom: 20px;
	}

	&__list {
		flex-direction: column;
		gap: 20px;
	}

	&__left {
		justify-content: flex-end;
	}

	&__img {
		width: 100%;
		max-width: 200px;
	}

	&__block {
		display: contents;
	}

	&__name {
		color: #fff;
		font-size: 18px;
		font-style: normal;
		font-weight: 400;
		line-height: 18px; /* 100% */
		letter-spacing: 0.4px;
		margin-bottom: 10px;
	}

	&__price {
		color: #fff;
		font-size: 16px;
		font-style: normal;
		font-weight: 400;
		line-height: 18px; /* 112.5% */
		letter-spacing: -0.5px;
	}

	&__right {
		flex-direction: column;
		align-items: flex-end;
		gap: 100px;
	}

	&__count {
		align-items: center;
		font-size: 18px;

		button {
			width: 40px;
			height: 40px;
			background: none;
			border: 1px solid #404040;
			color: #fff;

			&:hover {
				cursor: pointer;
			}
		}

		span {
			height: 40px;
			width: 60px;
			display: flex;
			align-items: center;
			justify-content: center;
			background: none;
			border: 1px solid #404040;
			color: #fff;
		}
	}
}

.payment {
	border-bottom: 1px solid #404040;
	padding: 10px 0 15px 0;

	&__left {
		align-items: center;
	}

	&__right {
		justify-content: flex-end;
		align-items: center;

		span {
			color: #fff;
			text-align: center;
			font-size: 24px;
			font-style: normal;
			font-weight: 400;
			line-height: 28px; /* 116.667% */
			letter-spacing: -0.5px;
		}
	}
}

.comment {
	padding: 40px 0;

	&__title {
		color: #fff;
		font-size: 20px;
		font-style: normal;
		font-weight: 400;
		line-height: 28px; /* 140% */
		letter-spacing: -0.5px;
		margin-bottom: 20px;
	}

	&__textarea {
		background: #6a6a6a;
		width: 100%;
		height: 140px;
		padding: 20px;
		color: #fff;

		&:focus {
			outline: none;
		}
	}
}

.pay {
	&__btn {
		max-width: 100%;
		margin-bottom: 80px;
	}

	&__descr {
		color: #fff;
		font-size: 18px;
		font-style: normal;
		font-weight: 400;
		line-height: 18px; /* 100% */
		letter-spacing: 0.4px;
	}
}

@media screen and (max-width: 1023px) {
	.comment {
		&__inner {
			display: block;
		}

		&__left {
			display: none;
		}

		&__right {
			display: none;
		}

		&__middle {
			max-width: 100%;
		}
	}

	.pay {
		&__inner {
			display: none;
		}
	}
}

@media screen and (max-width: 767px) {
	.hero {
		padding: 20px 0;

		&__item {
			gap: 10px;
		}

		&__left {
			max-width: 25%;
		}

		&__block {
			width: 100%;
			max-width: 75%;
			display: flex;
			flex-direction: column;
		}

		&__right {
			max-width: 100%;
			display: flex;
			justify-content: flex-end;
			gap: 50px;
		}
	}

	.payment {
		&__title {
			font-size: 16px;
		}

		&__right {
			span {
				font-size: 16px;
			}
		}
	}

	.pay {
		&__btn {
			margin: 0;
			font-size: 16px;
		}
	}
}

@media screen and (max-width: 400px) {
	.hero {
		&__name {
			font-size: 12px;
		}

		&__price {
			font-size: 12px;
		}

		&__count {
			align-items: center;
			font-size: 12px;

			button {
				width: 22px;
				height: 22px;
				background: none;
				border: 1px solid #404040;
				color: #fff;

				&:hover {
					cursor: pointer;
				}
			}

			span {
				height: 22px;
				width: 30px;
				display: flex;
				align-items: center;
				justify-content: center;
				background: none;
				border: 1px solid #404040;
				color: #fff;
			}
		}
	}

	.payment {
		&__title {
			font-size: 12px;
		}

		&__right {
			span {
				font-size: 12px;
			}
		}
	}
}
</style>

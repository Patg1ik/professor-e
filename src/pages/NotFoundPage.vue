<script setup lang="ts">
import HeaderShop from '../components/HeaderShop.vue';
</script>

<template>
	<div class="wrapper">
		<header-shop />
		<main>
			<h1>Похоже, такая страница не найдена</h1>
		</main>
	</div>
</template>

<style scoped lang="scss">
// header
.header {
	&__inner {
		padding: 40px 0 20px 0;
		justify-content: space-between;
	}

	.nav {
		&__list {
			gap: 120px;
		}

		&__link {
			color: #fff;
			font-size: 20px;
			font-style: normal;
			font-weight: 400;
			line-height: 140%;
			transition: border 0.3s ease-in-out;

			&:hover {
				border-bottom: 1px solid #fff;
			}
		}
	}
}

main {
	display: flex;
	justify-content: center;
	align-items: center;
	height: 90vh;
}

h1 {
	font-size: 50px;
}
</style>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductsStore, LOCAL_SIZES } from '../stores/productsStore'

const name = ref('')
const price = ref(0)
const description = ref('')
const material1 = ref('')
const material2 = ref('')
const material3 = ref('')
const material4 = ref('')
const sizes = ref<number[]>([])

const store = useProductsStore()
const allSizes = ref(LOCAL_SIZES)

const clickBtn = () => {
	const materials = [material1.value, material2.value, material3.value, material4.value].filter(Boolean)
	const sizeStr = sizes.value
		.map((id) => LOCAL_SIZES.find((s) => s.size_id === id)?.name)
		.filter(Boolean)
		.join(' / ') || 'M / L'

	store.addProduct({
		title: name.value,
		price: price.value,
		description: description.value,
		size: sizeStr,
		material: materials.length ? materials.map((m) => `- ${m}`).join(' ') : '-',
		slides: ['/images/main-catalog/catalog1.jpg'],
		qty: 1,
		inCart: false,
	})

	name.value = ''
	price.value = 0
	description.value = ''
	material1.value = ''
	material2.value = ''
	material3.value = ''
	material4.value = ''
	sizes.value = []
}

onMounted(() => {
	allSizes.value = LOCAL_SIZES
})
</script>

<template>
	<section class="admin">
		<div class="container">
			<h1 class="section-title admin__title">Добавление товара (локально)</h1>
			<div class="admin__inner">
				<div class="admin__form">
					<form>
						<div class="form-group">
							<label for="name">Название</label>
							<input type="text" id="name" v-model="name" />
						</div>
						<div class="form-group">
							<label for="price">Цена</label>
							<input type="number" id="price" v-model="price" />
						</div>
						<div class="form-group">
							<label for="description">Описание</label>
							<textarea id="description" v-model="description"></textarea>
						</div>
						<div class="form-group">
							<label for="materials">Материалы</label>
							<input type="text" id="material1" v-model="material1" />
							<input type="text" id="material2" v-model="material2" />
							<input type="text" id="material3" v-model="material3" />
							<input type="text" id="material4" v-model="material4" />
						</div>
						<div class="form-group">
							<label for="sizes">Размеры</label>
							<select multiple v-model="sizes">
								<option
									v-for="(size, index) in allSizes"
									:key="index"
									:value="size.size_id"
								>
									{{ size.name }}
								</option>
							</select>
						</div>
						<button type="submit" @click.prevent="clickBtn()">Добавить товар</button>
					</form>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.admin {
	&__title {
		display: block;
		margin-bottom: 10px;
		float: none;
	}

	.form {
		&-group {
			margin-bottom: 10px;
		}
	}
}
</style>

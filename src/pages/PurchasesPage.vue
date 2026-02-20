<script setup lang="ts">
import { computed } from 'vue'
import FooterShop from '../components/FooterShop.vue'
import HeaderShop from '../components/HeaderShop.vue'
import { useProductsStore } from '../stores/productsStore'

const store = useProductsStore()
const products = computed(() => store.getPurchases())
</script>

<template>
  <header-shop></header-shop>
  <main>
    <section class="hero">
      <div class="container">
        <div class="hero__inner">
          <h2 class="hero__title section-title">Ваши покупки</h2>
          <div class="purchase" v-for="(order, orderIndex) in products" :key="orderIndex">
            <h3>Заказ #{{ 100000 + orderIndex }}</h3>
            <ul class="hero__list list-reset flex">
              <li
                  v-for="(product3, index) in order"
                  :key="index"
                  class="hero__item section-inner flex"
              >
                <router-link
                    :to="`/product/${product3.id}`"
                    style="display: contents"
                >
                  <div class="hero__left section-left flex">
                    <img :src="product3.slides[0]" class="hero__img" />
                  </div>
                  <div class="hero__block">
                    <div class="hero__middle section-middle">
                      <h4 class="hero__name">
                        {{ product3.title }}
                      </h4>
                      <span class="hero__price">
                        ${{ product3.price * product3.qty }}.00
                      </span>
                    </div>
                  </div>
                </router-link>
                <div class="hero__right section-right flex">
                </div>
              </li>
            </ul>
            <div class="purchase__total">
              Итого по заказу: ${{ order.reduce((a, b) => a + b.price * b.qty, 0) }}.00
            </div>
          </div>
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

  .purchase {
    &:not(:last-child) {
      margin-bottom: 40px;
    }
  }

  .purchase__total {
    color: #fff;
    font-size: 18px;
    margin-top: 10px;
  }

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
}

@media screen and (max-width: 400px) {
  .hero {
    &__name {
      font-size: 12px;
    }

    &__price {
      font-size: 12px;
    }
  }
}
</style>

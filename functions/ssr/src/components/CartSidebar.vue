<!--
  Carrinho — variante Glow (cosméticos).

  Fundo em cor de marca no topo, cantos arredondados e cápsula de brinde: o
  nicho vende por rotina e por amostra, e o carrinho e o ultimo lugar onde
  cabe oferecer "leve mais um passo". A regua de frete gratis vira barra de
  progresso, que e o padrao da categoria.

  A linha de amostra e estatica — nao ha brinde configurado na loja de demo.
-->
<template>
  <aside class="flex h-screen flex-col bg-white">
    <header class="bg-primary-50 px-6 pb-5 pt-6">
      <span class="font-brand text-2xl text-base-900">
        {{ $t.i19myShoppingCart }}
      </span>
      <p class="mt-0.5 text-sm text-base-600">{{ totalItems }} item(ns)</p>
    </header>
    <article class="grow overflow-y-auto">
      <div v-if="freeShippingFromValue" class="px-6 py-4">
        <div class="block h-1.5 w-full overflow-hidden rounded-full bg-primary-100">
          <div
            class="h-full rounded-full bg-primary transition-all"
            :style="{ width: progressoFrete + '%' }"
          ></div>
        </div>
        <p class="mt-2 text-xs text-base-600">
          <template v-if="freeShippingFromValue > shoppingCart.subtotal">
            {{ $t.i19add$1ToEarn.replace('$1',
              $money(freeShippingFromValue - shoppingCart.subtotal)) }}
            <strong class="lowercase">{{ $t.i19freeShipping }}</strong>
          </template>
          <template v-else>
            {{ $t.i19freeShippingFrom }} {{ $money(freeShippingFromValue) }}
          </template>
        </p>
      </div>
      <ul class="flex flex-col-reverse px-5 pb-2">
        <li
          v-for="(item, i) in shoppingCart.items"
          :key="item._id || i"
          class="border-b border-base-100 last:border-b-0"
        >
          <CartItem :item="item" class="py-4" />
        </li>
      </ul>
      <div class="mx-5 mb-4 rounded-xl bg-primary-50 px-4 py-3 text-sm
        text-base-700">
        Amostra de sérum inclusa em pedidos acima de R$ 149
      </div>
      <CartSuggestedProducts
        v-if="suggestedProductIds.length"
        :ordered-product-ids="suggestedProductIds"
      />
    </article>
    <footer class="border-t border-base-100 px-6 pb-4 pt-5">
      <div class="flex items-baseline justify-between">
        <span class="text-sm text-base-600">{{ $t.i19subtotal }}</span>
        <Prices :price="shoppingCart.subtotal" class="text-xl font-semibold" />
      </div>
      <CheckoutLink
        to="checkout"
        class="mt-4 block w-full rounded-full bg-base-900 py-4 text-center text-sm
        font-semibold text-white no-underline transition hover:bg-primary"
      >
        {{ $t.i19checkout }}
      </CheckoutLink>
      <a
        href="#"
        @click.prevent="emit('close')"
        class="mt-3 block text-center text-sm text-base-500 ui-link"
      >
        {{ $t.i19continueShopping }}
      </a>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { freeShippingFromValue } from '@@sf/state/modules-info';
import { shoppingCart, totalItems } from '@@sf/state/shopping-cart';
import CheckoutLink from '@@sf/components/CheckoutLink.vue';
import Prices from '~/components/Prices.vue';
import CartItem from '~/components/CartItem.vue';
import CartSuggestedProducts from '~/components/CartSuggestedProducts.vue';
import { suggestedProductIds } from '~/state/cart-suggested-products';

const emit = defineEmits(['close']);
const progressoFrete = computed(() => {
  const alvo = freeShippingFromValue.value;
  if (!alvo) return 0;
  return Math.min(100, Math.round((shoppingCart.subtotal / alvo) * 100));
});
</script>

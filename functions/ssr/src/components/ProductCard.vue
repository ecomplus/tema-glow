<!--
  Card de produto — variante Glow (beleza / cosméticos).
  Referência de mercado: Sallve.

  O card do starter é "de marketplace": moldura branca, sombra e anel no
  hover, zoom de 110% na imagem, botão de comprar sobreposto. Aqui nada disso
  existe. O idioma do nicho é editorial:

    - imagem 3:4 vertical, sem moldura e sem zoom (a foto de produto de
      beleza já é composta; ampliar estraga o enquadramento);
    - nome do produto em corpo pequeno e caixa normal, sem competir com a foto;
    - preço com peso, porque é a única informação que precisa saltar;
    - botão de comprar abaixo do card e em largura total, aparecendo no hover
      só no desktop — não flutuando sobre a imagem.

  A troca da segunda imagem no hover foi mantida: em beleza a foto de textura
  ou de swatch é decisiva, e é barata (só carrega depois do primeiro hover).
-->
<template>
  <article
    ref="card"
    :data-sku="product.sku"
    class="group relative mx-auto h-full max-w-[350px] py-2"
  >
    <ALink :href="link" class="flex h-full flex-col">
      <div class="relative overflow-hidden bg-base-100">
        <span v-if="images?.length" class="text-xs text-opacity-70">
          <AImg
            :picture="images[0]"
            :alt="title"
            class="block aspect-[3/4] w-full object-cover"
          />
          <AImg
            v-if="!isMobile && images[1] && wasHoveredOnce"
            :picture="images[1]"
            :alt="title"
            class="absolute left-0 top-0 z-10 block aspect-[3/4] w-full
            object-cover text-transparent opacity-0 transition-opacity
            group-hover:opacity-100 motion-safe:duration-500"
          />
        </span>
        <div v-else class="aspect-[3/4] w-full bg-base-100" />
        <span
          v-if="discountPercentage"
          class=":uno: absolute left-3 top-3 z-20 rounded-full bg-primary
          px-2.5 py-0.5 text-[0.6875rem] font-medium tracking-wide
          text-on-primary"
        >
          -{{ discountPercentage }}%
        </span>
      </div>

      <div class="flex grow flex-col pt-3 [&>:last-child]:mt-auto">
        <component
          :is="headingTag"
          class="line-clamp-2 text-sm font-normal leading-snug no-underline"
          :class="[
            isActive ? 'text-base-800' : 'text-base-500',
            link ? 'group-hover:text-primary' : null,
          ]"
        >
          {{ title }}
        </component>
        <p v-if="ficha" class="mt-1 text-xs text-base-500">{{ ficha }}</p>
        <div class="pt-2">
          <div v-if="isActive" class="[&_*]:font-medium">
            <Prices :product="product" />
          </div>
          <span v-else class="bg-warning-100 text-warning-700 ui-badge">
            {{ !isInStock ? $t.i19outOfStock : $t.i19inactive }}
          </span>
        </div>
        <div v-if="isFailedToCart" class="pt-1 text-sm text-warning-800">
          {{ $t.i19someItemIsUnavailable }}
        </div>
        <button
          v-if="isActive && !hasVariations && !isFailedToCart"
          class=":uno: mt-3 hidden w-full opacity-0 transition
          ui-btn-sm ui-btn-secondary group-hover:opacity-100 md:block"
          :style="buyCtaColor
            ? `background: ${buyCtaColor}; border-color: ${buyCtaColor}`
            : null"
          @click.stop.prevent="loadToCart(1)"
        >
          {{ $t.i19addToCart }}
        </button>
      </div>
    </ALink>
  </article>
</template>

<script setup lang="ts">
import { useElementHover } from '@vueuse/core';
import {
  type Props as UseProductCardProps,
  useProductCard,
} from '@@sf/composables/use-product-card';
import { isMobile } from '@@sf/sf-lib';
import { getAbValue } from '@@sf/state/ab-experiment';
import { textoSpec, useSpecs } from '~/lib/specs';
import Prices from '~/components/Prices.vue';

export type Props = UseProductCardProps & {
  headingTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}
const props = withDefaults(defineProps<Props>(), {
  headingTag: 'h3',
});
const {
  product,
  title,
  link,
  images,
  isInStock,
  isActive,
  discountPercentage,
  hasVariations,
  loadToCart,
  isFailedToCart,
} = useProductCard(props as UseProductCardProps);
const card = ref<HTMLElement | null>(null);

/* Ativo e volume: o que o tema promete na home tem de estar no card. */
const specs = useSpecs(product);
const ficha = computed(() => {
  return ['ativo', 'acabamento', 'volume']
    .map((chave) => textoSpec(specs.value, chave))
    .filter(Boolean)
    .join(' · ');
});

const isHovered = useElementHover(card);
const wasHoveredOnce = ref(false);
const unwatch = watch(isHovered, () => {
  wasHoveredOnce.value = true;
  unwatch();
});
const buyCtaColor = getAbValue('buyCtaColor');
</script>

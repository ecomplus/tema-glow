<template>
  <header
    ref="header"
    class="relative top-0 z-50 transition-colors"
    :class="[
      isSticky && !isSidenavOpen ? 'bg-white/80' : 'bg-white',
      isSticky ? 'py-2 shadow backdrop-blur-md md:py-3' : 'py-3 sm:py-4 md:py-5',
    ]"
  >
    <!--
      Header em DUAS LINHAS com o logo centralizado — arquétipo "clean/chic".

      O starter põe logo, menu e ícones na mesma linha, com o logo à esquerda:
      é layout de loja de catálogo, otimizado para densidade. Em moda editorial
      a primeira dobra vende a marca antes do produto, e o logo centralizado
      com o menu respirando abaixo é o idioma do nicho (Amaro, e praticamente
      toda vitrine de moda).

      A busca também muda de peso: aqui ela é um ícone discreto, não o centro
      do header — quem entra em loja de moda navega, não busca SKU.
    -->
    <div class="mx-auto grid w-screen grid-cols-3 items-center px-2 sm:px-5
      lg:w-[calc(100vw-1rem)] xl:max-w-[82rem]">
      <div class="justify-self-start lg:hidden">
        <button
          class="my-1 px-2"
          popovertarget="headerSidenav"
          :aria-label="$t.i19toggleMenu"
          @click="isSidenavOpen = !isSidenavOpen"
        >
          <i
            class="text-3xl text-base-500"
            :class="isSidenavOpen ? 'i-close' : 'i-bars-3-bottom-left'"
          ></i>
        </button>
      </div>
      <div class="hidden lg:block"></div>
      <div class="justify-self-center">
        <slot name="logo" />
      </div>
      <div class="flex
        items-center justify-end gap-4 justify-self-end px-2 text-base-800">
        <form action="/s" method="get" class="relative">
          <label for="HeaderSearch" class="sr-only">
            {{ $t.i19searchProducts }}
          </label>
          <Fade>
            <div
              v-show="isSearchOpen"
              class="absolute -right-0.5 -top-2.5 flex items-stretch"
            >
              <div class="hidden w-12 bg-gradient-to-r from-transparent
                to-white sm:block"></div>
              <input
                ref="searchInput"
                type="search"
                id="HeaderSearch"
                name="q"
                v-model.trim="searchTerm"
                class="border-1 w-72 max-w-md
                border-primary/20 bg-gradient-to-r from-white to-primary-50
                py-3 pl-5 pr-12 text-base ring-0 md:w-screen"
                :placeholder="`${$t.i19searchProducts} ...`"
              />
            </div>
          </Fade>
          <button
            type="submit"
            :aria-label="$t.i19searchProducts"
            @click="(ev) => isSearchOpen && searchTerm || toggleSearch(ev)"
          >
            <i
              class="size-7 i-magnifying-glass
              hover:scale-110 hover:text-primary active:scale-125"
              :class="isSearchOpen && 'text-primary-600 -translate-x-2'"
            ></i>
          </button>
        </form>
        <Suspense>
          <AccountMenu v-if="!isMobile" class="hidden sm:block">
            <template #button="{ open }">
              <i
                class="size-7 i-user-circle
                hover:scale-110 hover:text-primary active:scale-125"
                :class="open ? 'text-black scale-110' : null"
              ></i>
            </template>
          </AccountMenu>
        </Suspense>
        <a
          :href="$settings.cartUrl || '/app/'"
          :aria-label="$t.i19openCart"
          @click.prevent="isCartOpen = !isCartOpen"
          class="group relative"
          role="button"
        >
          <i class="size-7 i-shopping-bag group-hover:scale-110
            group-hover:text-primary group-active:scale-125"></i>
          <span
            v-if="cartTotalItems"
            class="absolute -right-1.5 -top-1 ui-badge-pill-sm"
          >
            {{ cartTotalItems }}
          </span>
        </a>
      </div>
    </div>

    <!-- Segunda linha: menu centralizado, só no desktop. -->
    <div
      v-if="!isMobile && inlineMenuTrees.length"
      class="mt-4 hidden justify-center lg:flex"
      :class="isSticky ? 'lg:mt-2' : null"
    >
      <ShopHeaderMenu
        v-bind="{ inlineMenuTrees, atalhos }"
        class="[&_h3]:text-[0.6875rem] [&_h3]:font-medium [&_h3]:uppercase
        [&_h3]:tracking-[0.18em] [&_ul]:gap-8"
      />
    </div>

    <Drawer
      v-if="!isScreenLg"
      v-model="isSidenavOpen"
      model-to="v-show"
      :has-close-button="false"
      position="absolute"
      id="headerSidenav"
      :popover="isMounted ? null : 'auto'"
      :class="isSticky ? 'mt-2 md:mt-3' : 'mt-3 sm:mt-4 md:mt-5'"
      :style="{
        top: isMounted ? null : sidenavPosTop,
        height: `calc(100vh - ${sidenavPosTop})`,
        maxHeight: `calc(100dvh - ${sidenavPosTop})`,
      }"
    >
      <ShopSidenav class="pt-6" v-bind="{ categoryTrees, atalhos }" />
    </Drawer>
    <Drawer
      v-model="isSearchOpen"
      :is-hidden="!quickSearchTerm"
      :has-close-button="false"
      :anchor-el="searchInput?.parentElement"
      position="absolute"
      placement="top"
      animation="scale"
      max-width="55rem"
      class="bg-transparent lg:mt-12"
      :class="isSticky ? 'mt-2 md:mt-3' : 'mt-3 sm:mt-4 md:mt-5'"
    >
      <Suspense>
        <SearchModal v-if="isSearchOpenOnce" :term="quickSearchTerm" :escopo="escopoBusca" />
        <template #fallback>
          <div class="container mx-auto">
            <Skeleton class="p-6" is-large is-bold />
          </div>
        </template>
      </Suspense>
    </Drawer>
    <Teleport v-if="isMounted" to="#teleported-overlap">
      <Drawer
        v-model="isCartOpen"
        placement="end"
        backdrop-target="#teleported-overlap"
        class="shadow"
      >
        <Suspense>
          <CartSidebar v-if="isCartOpenOnce" @close="isCartOpen = false" />
          <template #fallback>
            <div class="h-full bg-white">
              <Skeleton class="px-6 pt-16" is-bold />
            </div>
          </template>
        </Suspense>
      </Drawer>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import type { EscopoBusca } from '~/lib/escopo-busca';
import type { Atalho } from '~/components/ShopHeaderMenu.vue';
import {
  type Props as UseShopHeaderProps,
  useShopHeader,
} from '@@sf/composables/use-shop-header';
import { isMobile, isScreenLg, requestIdleCallback } from '@@sf/sf-lib';
import Drawer from '@@sf/components/Drawer.vue';
import ShopSidenav from '~/components/ShopSidenav.vue';
import ShopHeaderMenu from '~/components/ShopHeaderMenu.vue';

export type Props = Omit<UseShopHeaderProps, 'header'> & {
  atalhos?: Atalho[];
  escopoBusca?: EscopoBusca;
}
const SearchModal = defineAsyncComponent(() => import('~/components/SearchModal.vue'));
const CartSidebar = defineAsyncComponent(() => import('~/components/CartSidebar.vue'));
const AccountMenu = defineAsyncComponent(async () => {
  if (!import.meta.env.SSR) {
    await new Promise((resolve) => { requestIdleCallback(resolve); });
  }
  return import('~/components/AccountMenu.vue');
});
const props = defineProps<Props>();
const header = ref<HTMLElement | null>(null);
const searchInput = ref<HTMLInputElement | null>(null);
const {
  isSticky,
  positionY,
  categoryTrees,
  inlineMenuTrees,
  isSearchOpen,
  isSearchOpenOnce,
  searchTerm,
  quickSearchTerm,
  toggleSearch,
  isCartOpen,
  isCartOpenOnce,
  cartTotalItems,
  handleOnMounted,
} = useShopHeader({ ...props, header, searchInput });
const isSidenavOpen = ref(false);
const sidenavPosTop = computed(() => `calc(${(positionY.value || 94)}px - .75rem)`);
const isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
  handleOnMounted();
});
</script>

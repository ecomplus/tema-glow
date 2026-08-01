<!--
  Rodapé — variante Glow (beleza). Referência: Sallve.

  Estrutura de coluna única centralizada em vez das três colunas do starter:
  logo grande no topo, links em linha, redes embaixo. É o rodapé de marca, não
  de catálogo — em beleza o rodapé não é ferramenta de navegação, é assinatura.
  Fundo branco, um filete só, sem bloco cinza.
-->
<template>
  <footer class="mt-auto w-screen border-t border-base-200 bg-white pt-14">
    <div class="text-center ui-section">
      <div class="[&_img]:mx-auto [&_img]:max-w-[190px]">
        <slot name="logo" />
      </div>
      <p
        v-if="$settings.description"
        class="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-base-600"
      >
        {{ $settings.description }}
      </p>

      <nav v-if="pageLinks?.length || categories?.length" class="mt-10">
        <ul
          class="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[0.6875rem]
          font-medium uppercase tracking-[0.16em] text-base-700"
        >
          <li v-for="({ name, slug }, i) in categories" :key="`c-${i}`">
            <a :href="`/${slug}`" class="hover:text-primary">{{ name }}</a>
          </li>
          <li v-for="({ title, href }, i) in pageLinks" :key="`p-${i}`">
            <ALink :href="href" class="hover:text-primary">{{ title }}</ALink>
          </li>
          <li>
            <a href="/s/" class="hover:text-primary">{{ $t.i19allProducts }}</a>
          </li>
        </ul>
      </nav>

      <div class="mt-9 flex justify-center gap-3 text-base-400">
        <span v-for="(href, network) in socialNetworks" :key="network">
          <SocialNetworkLink :network="network" class="p-1 hover:text-primary">
            <template v-if="network === 'whatsapp'" #append>
              <span class="ml-1 text-sm text-base-600">
                {{ $settings.whatsapp }}
              </span>
            </template>
          </SocialNetworkLink>
        </span>
      </div>
      <div v-if="$settings.phone" class="mt-3 text-sm text-base-600">
        <ALink
          :href="`tel:${$settings.phone.replace(/\D/g, '')}`"
          class="hover:text-primary"
        >{{ $settings.phone }}</ALink>
      </div>
    </div>
    <div class="mt-12">
      <FooterStamps :stamps="stamps" />
    </div>
  </footer>
</template>

<script setup lang="ts">
import type { Categories } from '@cloudcommerce/api/types';
import type { LayoutContent } from '@@sf/content';
import { socialNetworks } from '@@sf/sf-lib';
import SocialNetworkLink from '@@sf/components/SocialNetworkLink.vue';
import FooterStamps from '~/components/FooterStamps.vue';

export type Props = {
  stamps?: LayoutContent['footer']['stamps'];
  categories?: Array<Partial<Categories> & { name: string; slug: string }>;
  categoriesColTitle?: string;
  pageLinks?: Array<{ title: string; href: string }>;
  pagesColTitle?: string;
}
defineProps<Props>();
</script>

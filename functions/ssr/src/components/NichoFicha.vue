<!--
  Ficha de beleza: em que passo entra, para qual pele serve e o que tem dentro.

  Todos os tipos de pele aparecem, e não só os indicados: ver que "Seca" ficou
  apagado é informação — evita a compra errada, que em cosmético não volta.
-->
<template>
  <div class="grid gap-4 rounded-lg bg-primary-100/60 p-5">
    <div v-if="passoAtual" class="flex flex-wrap gap-x-2 gap-y-1 text-xs">
      <span
        v-for="(passo, i) in passos"
        :key="passo"
        class="rounded-full px-3 py-1"
        :class="passo === passoAtual
          ? 'bg-primary font-semibold text-white' : 'bg-white/70 text-base-500'"
      >{{ i + 1 }}. {{ passo }}</span>
    </div>
    <p v-if="ativo" class="text-sm text-base-700">
      Ativo principal
      <strong class="block font-brand text-xl font-normal text-base-900">{{ ativo }}</strong>
    </p>
    <div v-if="pelesIndicadas.length">
      <p class="mb-2 text-sm text-base-700">Para a sua pele</p>
      <ul class="flex flex-wrap gap-2 text-sm">
        <li
          v-for="pele in peles"
          :key="pele"
          class="flex items-center gap-1 rounded-full border px-3 py-1"
          :class="pelesIndicadas.includes(pele)
            ? 'border-primary bg-white font-semibold text-base-900'
            : 'border-base-200 text-base-400 line-through'"
        >
          <i v-if="pelesIndicadas.includes(pele)" class="text-primary i-check"></i>
          {{ pele }}
          <span v-if="!pelesIndicadas.includes(pele)" class="sr-only">(não indicado)</span>
        </li>
      </ul>
    </div>
    <p v-if="textura" class="text-sm text-base-700">
      <strong class="text-base-900">{{ textura }}</strong>
    </p>
    <p v-if="volume" class="text-xs text-base-600">
      {{ volume }}<template v-if="precoPorMedida"> · {{ precoPorMedida }}</template>
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Products } from '@cloudcommerce/api/types';
import { formatMoney, price as getPrice } from '@ecomplus/utils';
import { listaSpec, medidaSpec, textoSpec } from '~/lib/specs';

export type Props = { product: Products }
const props = defineProps<Props>();
const passos = ['Limpar', 'Tratar', 'Hidratar', 'Proteger'];
const peles = ['Normal', 'Seca', 'Mista', 'Oleosa', 'Sensível'];
const specs = computed(() => props.product.specifications);
const passoAtual = computed(() => textoSpec(specs.value, 'passo'));
const ativo = computed(() => textoSpec(specs.value, 'ativo'));
const volume = computed(() => textoSpec(specs.value, 'volume'));
const pelesIndicadas = computed(() => listaSpec(specs.value, 'tipo_de_pele'));
const textura = computed(() => {
  const acabamento = textoSpec(specs.value, 'acabamento');
  const cobertura = textoSpec(specs.value, 'cobertura');
  return [
    acabamento && `Acabamento ${acabamento.toLowerCase()}`,
    cobertura && `cobertura ${cobertura.toLowerCase()}`,
  ].filter(Boolean).join(', ');
});
const precoPorMedida = computed(() => {
  const medida = medidaSpec(specs.value, 'volume');
  if (!medida) return '';
  const preco = formatMoney((getPrice(props.product) / medida.base) * 10);
  return `${preco} a cada 10 ${medida.isVolume ? 'ml' : 'g'}`;
});
</script>

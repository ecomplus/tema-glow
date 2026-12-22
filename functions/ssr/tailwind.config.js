import { fileURLToPath } from 'node:url';
// Ícones: Phosphor tem traço fino e elegante, alinhado ao editorial de beleza.
import { icons as iPhosphor } from '@iconify-json/ph';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
process.env.STOREFRONT_BASE_DIR = __dirname;

// eslint-disable-next-line import/first
import { genTailwindConfig } from '@cloudcommerce/storefront/config/storefront.tailwind.mjs';

/*
 * Tema da variante "Glow Commerce" (nicho de beleza / cosméticos).
 *
 * As cores de marca (primary/secondary) NÃO vêm daqui: são lidas de
 * `content/settings.json` pelo próprio `genTailwindConfig`, para continuarem
 * editáveis pelo CMS. Aqui fica só o que o CMS não expõe — a escala neutra e
 * o raio de borda.
 *
 * A escala neutra é nude/blush em vez de cinza, derivada da paleta do nicho em
 * `www.e-com.plus/src/config/brands.ts` (marca `glow-commerce`): surface
 * #fffcfa, surfaceAlt #faf0ec, border #eedfd9, inkSoft #6e5a5f, ink #3a2a2e.
 * Essa paleta veio de levantamento de temas campeões do nicho — é a única das
 * três variantes com essa origem.
 *
 * A referência de mercado adotada (rituaria.com.br) opera num neutro mais frio
 * e quase preto; aqui o neutro é quente. É uma decisão em aberto: validar qual
 * lê melhor antes de fechar a identidade.
 */
const themeOptions = {
  generalIconSets: [iPhosphor],
  /*
   * O pacote apelida `i-close` para `x-mark`, nome do heroicons. No conjunto
   * deste tema ele se chama `x`: sem o apelido o botão de fechar do menu,
   * da busca e do carrinho sai vazio, e o build só avisa no meio do log.
   */
  iconAliases: { close: 'x' },
  baseColor: {
    50: '#fffcfa',
    100: '#faf0ec',
    200: '#f0e0da',
    300: '#ddc4bc',
    400: '#c09f97',
    500: '#9c7c77',
    600: '#7f6360',
    700: '#6e5a5f',
    800: '#4f3b40',
    900: '#3a2a2e',
    950: '#241a1d',
  },
};

const tailwindConfig = genTailwindConfig(themeOptions);

// Cantos bem suaves: o nicho lê "cuidado", não "tecnologia".
tailwindConfig.theme.extend.borderRadius = {
  ...tailwindConfig.theme.extend.borderRadius,
  DEFAULT: '0.625rem',
};

export default {
  ...tailwindConfig,
  themeOptions,
};

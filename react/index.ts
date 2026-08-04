/* ==========================================================================
   SUAPE — Kit de marca para React
   --------------------------------------------------------------------------
   Ponto de entrada único. Importe daqui, não dos arquivos internos:

     import { SuapeSplash, SuapeBotao, SuapeLogo } from './suape-brand/react';
   ========================================================================== */

/* --- Marca ------------------------------------------------------------- */
export { SuapeLogo } from './SuapeLogo';
export { MarcaAnimada } from './MarcaAnimada';
export type { MarcaAnimadaRef } from './MarcaAnimada';
export { SuapeSplash, EnvolverComSplash } from './SuapeSplash';

/* --- Interface --------------------------------------------------------- */
export {
  SuapeBotao,
  SuapeBotaoLink,
  SuapeCartao,
  SuapeCartaoCabecalho,
  SuapeCartaoCorpo,
  SuapeCartaoRodape,
  SuapeEntrada,
  SuapeAreaTexto,
  SuapeSelecao,
  SuapeEtiqueta,
} from './ui';

export type {
  BotaoProps,
  BotaoLinkProps,
  VarianteBotao,
  TamanhoBotao,
  CartaoProps,
  CabecalhoCartaoProps,
  EntradaProps,
  AreaTextoProps,
  SelecaoProps,
  EtiquetaProps,
} from './ui';

/* --- Layout ------------------------------------------------------------ */
export { SuapeCabecalho, SuapeRodape } from './layout';
export type { CabecalhoProps, RodapeProps, ItemNavegacao } from './layout';

/* --- Tipos ------------------------------------------------------------- */
export type {
  FormatoMarca,
  EstiloAnimacao,
  TemaSplash,
  MarcaAnimadaProps,
  SplashProps,
  EnvolverComSplashProps,
  LogoProps,
} from './tipos';

/* --- Núcleo ------------------------------------------------------------ */
/* Para quem precisa da timeline crua ou dos dados vetoriais. */
export { montarSVG, criarTimeline, montarSemAnimacao, TEMPOS } from '../core/animacao.js';
export { GerenciadorDeSom } from '../core/som.js';
export { LOGOS, LOGO_HORIZONTAL, LOGO_QUADRADO, CORES } from '../core/logo-data.js';

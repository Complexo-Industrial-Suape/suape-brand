/* Tipos do motor de animação (core/animacao.js).
   Mantidos à mão: o JSDoc do módulo documenta, mas não é preciso o bastante
   para consumo em TypeScript estrito. */

import type { FormatoLogo } from './logo-data';

export type FormatoMarca = 'horizontal' | 'quadrado';
export type EstiloAnimacao = 'caindo' | 'convergencia';

export interface MarcosTempo {
  estrutura: number;
  passoEstrutura: number;
  nos: number;
  passoNos: number;
  sol?: number;
  letras: number;
  passoLetras: number;
  legenda: number;
  filete: number;
  pulso: number;
}

export declare const TEMPOS: Record<EstiloAnimacao, MarcosTempo>;

/** Contrato mínimo esperado do gerenciador de som — permite substituir por um duplo em testes. */
export interface SintetizadorDeSom {
  tocarImpacto(altura?: number, pesado?: boolean): void;
  tocarConclusao(): void;
}

export interface OpcoesTimeline {
  /** Container onde o SVG já foi renderizado. */
  raiz: HTMLElement;
  /** Elemento que recebe o pulso final. */
  viewport?: HTMLElement | null;
  /** Bloco da legenda institucional. */
  legenda?: HTMLElement | null;
  /** Elemento que treme no impacto do sol central. */
  cartao?: HTMLElement | null;
  formato?: FormatoMarca;
  estilo?: EstiloAnimacao;
  velocidade?: number;
  pausada?: boolean;
  som?: SintetizadorDeSom | null;
  aoAtualizar?: (() => void) | null;
  aoCompletar?: (() => void) | null;
}

export interface OpcoesMontagemEstatica {
  raiz: HTMLElement;
  formato?: FormatoMarca;
  legenda?: HTMLElement | null;
}

/** Marcação SVG de um formato da marca, pronta para innerHTML. */
export declare function montarSVG(formato?: FormatoMarca): string;

/**
 * Constrói a timeline GSAP da montagem da marca.
 * O primeiro parâmetro é a instância de GSAP do projeto consumidor — o kit não
 * embute o GSAP para não duplicá-lo no bundle.
 */
export declare function criarTimeline(
  gsap: typeof import('gsap').gsap,
  opcoes: OpcoesTimeline,
): gsap.core.Timeline;

/** Posiciona a marca no estado final, sem animar (movimento reduzido). */
export declare function montarSemAnimacao(
  gsap: typeof import('gsap').gsap,
  opcoes: OpcoesMontagemEstatica,
): void;

export declare const CORES: { azul: string; amarelo: string };
export declare const LOGOS: Record<FormatoMarca, FormatoLogo>;

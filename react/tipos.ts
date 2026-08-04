import type { CSSProperties, ReactNode } from 'react';

/** Formatos oficiais da marca. */
export type FormatoMarca = 'horizontal' | 'quadrado';

/** Estilos de montagem animada da marca. */
export type EstiloAnimacao = 'caindo' | 'convergencia';

/** Fundos disponíveis para o palco da animação. */
export type TemaSplash = 'branco' | 'offwhite' | 'escuro' | 'transparente';

export interface MarcaAnimadaProps {
  /** @default 'horizontal' */
  formato?: FormatoMarca;
  /** @default 'caindo' */
  estilo?: EstiloAnimacao;
  /** @default 'branco' */
  tema?: TemaSplash;
  /** Multiplicador de velocidade da timeline. @default 1 */
  velocidade?: number;
  /** Inicia sozinha ao montar. @default true */
  reproduzirAutomaticamente?: boolean;
  /** Repete indefinidamente. @default false */
  repetir?: boolean;
  /**
   * Efeitos sonoros de impacto.
   * Navegadores só liberam áudio após interação do usuário — em abertura
   * automática de página o som não toca. @default false
   */
  som?: boolean;
  /** Exibe "SUAPE / COORDENADORIA DE INOVAÇÃO" sob a marca. @default true */
  legenda?: boolean;
  /** Controles de reprodução, para demonstração e catálogo. @default false */
  controles?: boolean;
  /** Disparado ao término da montagem. */
  aoFinalizar?: () => void;
  className?: string;
  style?: CSSProperties;
}

export interface SplashProps {
  /** @default 'horizontal' */
  formato?: FormatoMarca;
  /** @default 'caindo' */
  estilo?: EstiloAnimacao;
  /**
   * Fundo da abertura.
   * A marca pede branco na abertura oficial — as demais opções existem para
   * demonstrações e catálogos. @default 'branco'
   */
  tema?: TemaSplash;
  /** @default 1 */
  velocidade?: number;
  /** @default false */
  som?: boolean;
  /** @default true */
  legenda?: boolean;
  /** Botão discreto de "Pular" no canto. @default false */
  permitirPular?: boolean;
  /** Exibe apenas uma vez por sessão do navegador. @default false */
  umaVezPorSessao?: boolean;
  /** @default 'suape_splash_exibida' */
  chaveSessao?: string;
  /** Duração do fade de saída, em ms. @default 600 */
  duracaoSaida?: number;
  /** Disparado quando a splash termina de sair da tela. */
  aoFinalizar?: () => void;
  /** Classes extras na sobreposição de tela cheia. */
  className?: string;
}

export interface EnvolverComSplashProps extends SplashProps {
  children: ReactNode;
}

export interface LogoProps {
  /** @default 'horizontal' */
  formato?: FormatoMarca;
  /** Altura renderizada. Aceita qualquer unidade CSS. @default '40px' */
  altura?: string | number;
  /**
   * Versão monocromática branca, para fundo azul ou escuro.
   * @default false
   */
  monocromatica?: boolean;
  /** Texto alternativo. Um padrão adequado é aplicado se omitido. */
  alt?: string;
  className?: string;
  style?: CSSProperties;
}

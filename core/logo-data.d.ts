/* ARQUIVO GERADO — não edite a mão.
 * Origem: fontes-originais/ (pranchetas oficiais da marca).
 * Regenere com: python scripts/gerar-assets.py
 */

export interface ParametrosEntrada {
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export interface ElementoLogo {
  id: string;
  tag: 'path' | 'polygon' | 'rect';
  cor: 'azul' | 'amarelo';
  d?: string;
  points?: string;
  x?: string;
  y?: string;
  width?: string;
  height?: string;
  /** Estado inicial no estilo de convergência diagonal */
  diagonal: ParametrosEntrada;
  /** Estado inicial no estilo de bloquinhos caindo */
  falling: ParametrosEntrada;
}

export interface FormatoLogo {
  viewBox: string;
  elementos: ElementoLogo[];
}

export declare const CORES: { azul: string; amarelo: string };
export declare const LOGO_HORIZONTAL: FormatoLogo;
export declare const LOGO_QUADRADO: FormatoLogo;
export declare const LOGOS: { horizontal: FormatoLogo; quadrado: FormatoLogo };
declare const _default: typeof LOGOS;
export default _default;

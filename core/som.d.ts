/* Tipos do sintetizador de impacto (core/som.js). */

export declare class GerenciadorDeSom {
  /** @param mudo Começa mudo por padrão — navegadores bloqueiam áudio sem interação. */
  constructor(mudo?: boolean);

  ctx: AudioContext | null;
  mudo: boolean;

  /** Cria o AudioContext. Chame a partir de um gesto do usuário. */
  iniciar(): void;

  /** Baque de um bloco ao atingir o chão. */
  tocarImpacto(altura?: number, pesado?: boolean): void;

  /** Arpejo de conclusão da montagem da marca. */
  tocarConclusao(): void;

  /** Libera o AudioContext. Chame ao desmontar. */
  encerrar(): void;
}

export default GerenciadorDeSom;

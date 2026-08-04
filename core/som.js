/* ==========================================================================
   SUAPE — Síntese sonora de impacto
   --------------------------------------------------------------------------
   Sons gerados em tempo real pela Web Audio API. Não há arquivo de áudio para
   carregar, então a splash screen não espera download nenhum.

   Navegadores bloqueiam áudio até a primeira interação do usuário. Por isso o
   padrão é mudo: um som que não toca é melhor que um erro no console. Só ative
   quando houver clique ou toque antes da animação.
   ========================================================================== */

export class GerenciadorDeSom {
  /** @param {boolean} mudo Começa mudo por padrão — ver nota acima. */
  constructor(mudo = true) {
    this.ctx = null;
    this.mudo = mudo;
  }

  /**
   * Cria o AudioContext. Chame a partir de um gesto do usuário (clique, toque):
   * fora disso o contexto nasce suspenso e nada soa.
   */
  iniciar() {
    if (this.ctx || typeof window === 'undefined') return;
    const Contexto = window.AudioContext || window.webkitAudioContext;
    if (Contexto) this.ctx = new Contexto();
  }

  /** Baque de um bloco ao atingir o chão. */
  tocarImpacto(altura = 320, pesado = false) {
    if (this.mudo) return;
    this.iniciar();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const agora = this.ctx.currentTime;
      const duracao = pesado ? 0.12 : 0.08;
      const osc = this.ctx.createOscillator();
      const ganho = this.ctx.createGain();

      // Triangular soa mais encorpado; o glissando descendente dá o peso da queda.
      osc.type = pesado ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(altura, agora);
      osc.frequency.exponentialRampToValueAtTime(altura * 0.25, agora + duracao);

      ganho.gain.setValueAtTime(pesado ? 0.14 : 0.08, agora);
      ganho.gain.exponentialRampToValueAtTime(0.001, agora + duracao);

      osc.connect(ganho);
      ganho.connect(this.ctx.destination);
      osc.start(agora);
      osc.stop(agora + duracao);
    } catch (e) {
      console.warn('[suape] falha ao sintetizar impacto', e);
    }
  }

  /** Arpejo de Mi maior ao final da montagem da marca. */
  tocarConclusao() {
    if (this.mudo) return;
    this.iniciar();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const notas = [659.25, 830.61, 987.77, 1318.51]; // E5, G#5, B5, E6
      notas.forEach((frequencia, i) => {
        const inicio = this.ctx.currentTime + i * 0.06;
        const osc = this.ctx.createOscillator();
        const ganho = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(frequencia, inicio);

        ganho.gain.setValueAtTime(0, inicio);
        ganho.gain.linearRampToValueAtTime(0.06, inicio + 0.02);
        ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.6);

        osc.connect(ganho);
        ganho.connect(this.ctx.destination);
        osc.start(inicio);
        osc.stop(inicio + 0.6);
      });
    } catch (e) {
      console.warn('[suape] falha ao sintetizar conclusão', e);
    }
  }

  /** Libera o AudioContext. Chame ao desmontar para não vazar. */
  encerrar() {
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
    }
    this.ctx = null;
  }
}

export default GerenciadorDeSom;

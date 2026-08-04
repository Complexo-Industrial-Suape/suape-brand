/* ==========================================================================
   SUAPE — Motor de animação da marca
   --------------------------------------------------------------------------
   Implementação única da montagem animada da logo, compartilhada pelo
   componente React e pela versão vanilla. Trabalha só com elementos DOM e uma
   instância de GSAP recebida por parâmetro — não conhece framework nenhum.

   Dois formatos:  'horizontal' (SUAPE) e 'quadrado' (CIN)
   Dois estilos:   'caindo'     (bloquinhos com gravidade)
                   'convergencia' (peças convergem das bordas)

   Os tempos abaixo são a especificação da marca. Alterá-los muda a assinatura
   institucional — trate como valores fixos, não como parâmetros de ajuste.
   ========================================================================== */

import { LOGOS, CORES } from './logo-data.js';

/** Marcos da linha do tempo, em segundos. Ver GUIA-DE-MARCA.md. */
export const TEMPOS = {
  caindo: {
    estrutura: 0.0,   passoEstrutura: 0.09,
    nos: 0.35,        passoNos: 0.08,
    sol: 0.72,
    letras: 1.05,     passoLetras: 0.11,
    legenda: 1.75,
    filete: 2.05,
    pulso: 2.45,
  },
  convergencia: {
    estrutura: 0.0,   passoEstrutura: 0.10,
    nos: 0.40,        passoNos: 0.12,
    letras: 1.20,     passoLetras: 0.12,
    legenda: 2.20,
    filete: 2.50,
    pulso: 2.90,
  },
};

/* --------------------------------------------------------------------------
   Classificação das peças
   Cada formato nomeia suas peças de forma diferente (corner-* no horizontal,
   sq-blue-ribbon no quadrado), então a classificação é por papel, não por id.
   -------------------------------------------------------------------------- */

/* Os ids do kit são sempre [a-z0-9-], seguros como seletor. CSS.escape existe em
   todo navegador atual, mas falta em jsdom e em runtimes de SSR — daí o recuo. */
const escaparId = (id) =>
  typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(id) : id;

const ehEstrutura = (id) =>
  id.includes('corner') || id.includes('ribbon') || id.includes('diag');
const ehNo = (id) => id.includes('node');
const ehSol = (id) => id.includes('sun');
const ehLetra = (id) => id.includes('letter');

/**
 * Monta a marcação SVG de um formato.
 * @param {'horizontal'|'quadrado'} formato
 * @returns {string} SVG como string, pronto para innerHTML ou dangerouslySetInnerHTML
 */
export function montarSVG(formato = 'horizontal') {
  const dados = LOGOS[formato];
  if (!dados) throw new Error(`[suape] formato desconhecido: ${formato}`);

  const pecas = dados.elementos.map((el) => {
    const classe = `suape-${el.cor}`;
    if (el.tag === 'path') {
      return `<path id="${el.id}" class="${classe}" d="${el.d}"/>`;
    }
    if (el.tag === 'polygon') {
      return `<polygon id="${el.id}" class="${classe}" points="${el.points}"/>`;
    }
    return `<rect id="${el.id}" class="${classe}" x="${el.x}" y="${el.y}" width="${el.width}" height="${el.height}"/>`;
  });

  const rotulo =
    formato === 'quadrado'
      ? 'Coordenadoria de Inovação de Suape'
      : 'SUAPE — Coordenadoria de Inovação';

  return (
    `<svg viewBox="${dados.viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${rotulo}">` +
    pecas.join('') +
    `</svg>`
  );
}

/**
 * Constrói a timeline GSAP da montagem da marca.
 *
 * @param {object} gsap        Instância do GSAP (importada pelo chamador)
 * @param {object} opcoes
 * @param {HTMLElement} opcoes.raiz       Container onde o SVG já foi renderizado
 * @param {HTMLElement} [opcoes.viewport] Elemento do SVG, para o pulso final
 * @param {HTMLElement} [opcoes.legenda]  Bloco de legenda institucional
 * @param {HTMLElement} [opcoes.cartao]   Elemento que treme no impacto do sol
 * @param {'horizontal'|'quadrado'} [opcoes.formato]
 * @param {'caindo'|'convergencia'} [opcoes.estilo]
 * @param {number}  [opcoes.velocidade]   Multiplicador de tempo
 * @param {boolean} [opcoes.pausada]      Cria pausada, para controle externo
 * @param {object}  [opcoes.som]          GerenciadorDeSom, opcional
 * @param {Function} [opcoes.aoAtualizar]
 * @param {Function} [opcoes.aoCompletar]
 * @returns {object} timeline GSAP
 */
export function criarTimeline(gsap, opcoes = {}) {
  const {
    raiz,
    viewport = null,
    legenda = null,
    cartao = null,
    formato = 'horizontal',
    estilo = 'caindo',
    velocidade = 1,
    pausada = false,
    som = null,
    aoAtualizar = null,
    aoCompletar = null,
  } = opcoes;

  if (!raiz) throw new Error('[suape] criarTimeline exige a opção "raiz"');

  const dados = LOGOS[formato];
  if (!dados) throw new Error(`[suape] formato desconhecido: ${formato}`);

  const t = TEMPOS[estilo];
  if (!t) throw new Error(`[suape] estilo desconhecido: ${estilo}`);

  // A chave dentro do logo-data ainda usa os nomes originais do piloto
  const chaveEstado = estilo === 'caindo' ? 'falling' : 'diagonal';

  const buscar = (id) => raiz.querySelector(`#${escaparId(id)}`);
  const filtrar = (teste) => dados.elementos.filter((el) => teste(el.id));

  // --- Estado inicial de cada peça ----------------------------------------
  dados.elementos.forEach((el) => {
    const alvo = buscar(el.id);
    if (!alvo) return;
    const inicio = el[chaveEstado];
    gsap.set(alvo, {
      transformOrigin: '50% 50%',
      x: inicio.x,
      y: inicio.y,
      rotation: inicio.rotation,
      scale: inicio.scale,
      // Em convergência as peças ficam levemente visíveis desde o início,
      // sugerindo a silhueta da marca antes de se encaixarem.
      opacity: estilo === 'caindo' ? 0 : 0.15,
    });
  });

  let filete = null;
  if (legenda) {
    gsap.set(legenda, { opacity: 0, y: 20 });
    filete = legenda.querySelector('.suape-filete');
    if (filete) gsap.set(filete, { scaleX: 0, transformOrigin: '50% 50%' });
  }

  const linha = gsap.timeline({
    paused: pausada,
    onUpdate: aoAtualizar || undefined,
    onComplete: () => {
      if (som) som.tocarConclusao();
      if (aoCompletar) aoCompletar();
    },
  });

  linha.timeScale(velocidade);

  const tremerCartao = () => {
    if (!cartao) return;
    cartao.classList.add('suape-tremor');
    setTimeout(() => cartao.classList.remove('suape-tremor'), 180);
  };

  if (estilo === 'caindo') {
    // ---------------------------------------------------------------- caindo
    // Cada peça despenca, quica no chão (bounce.out) e achata no impacto
    // (squash & stretch). O achatamento entra perto do fim da queda, quando o
    // bounce já tocou o solo — daí os offsets relativos "<0.52" e afins.

    const achatar = (alvo, sy, sx, dur, quando) =>
      linha.to(alvo, {
        scaleY: sy, scaleX: sx, duration: dur,
        yoyo: true, repeat: 1, ease: 'power1.inOut',
      }, quando);

    filtrar(ehEstrutura).forEach((el, i) => {
      const alvo = buscar(el.id);
      if (!alvo) return;
      linha.to(alvo, {
        y: 0, rotation: 0, scale: 1, opacity: 1,
        duration: 0.65, ease: 'bounce.out',
        onStart: () => som?.tocarImpacto(240 + i * 35, true),
      }, t.estrutura + i * t.passoEstrutura);
      achatar(alvo, 0.88, 1.12, 0.07, '<0.52');
    });

    filtrar(ehNo).forEach((el, i) => {
      const alvo = buscar(el.id);
      if (!alvo) return;
      linha.to(alvo, {
        y: 0, rotation: 0, scale: 1, opacity: 1,
        duration: 0.58, ease: 'bounce.out',
        onStart: () => som?.tocarImpacto(360 + i * 40),
      }, t.nos + i * t.passoNos);
      achatar(alvo, 0.9, 1.1, 0.06, '<0.46');
    });

    // O sol é a peça pesada: gira 360°, cai mais longe e sacode o palco.
    const sol = filtrar(ehSol)[0];
    if (sol) {
      const alvo = buscar(sol.id);
      if (alvo) {
        linha.to(alvo, {
          y: 0, rotation: 0, scale: 1, opacity: 1,
          duration: 0.8, ease: 'bounce.out',
          onStart: () => { som?.tocarImpacto(180, true); tremerCartao(); },
        }, t.sol);
        linha.to(alvo, {
          scaleY: 0.82, scaleX: 1.18, duration: 0.08,
          yoyo: true, repeat: 1, ease: 'power2.out',
        }, '<0.65');
      }
    }

    filtrar(ehLetra).forEach((el, i) => {
      const alvo = buscar(el.id);
      if (!alvo) return;
      linha.to(alvo, {
        y: 0, rotation: 0, scale: 1, opacity: 1,
        duration: 0.55, ease: 'bounce.out',
        onStart: () => som?.tocarImpacto(480 + i * 60),
      }, t.letras + i * t.passoLetras);
      achatar(alvo, 0.9, 1.1, 0.05, '<0.44');
    });
  } else {
    // ---------------------------------------------------------- convergência
    // As peças deslizam das bordas para o centro e se encaixam. Sem quique:
    // o movimento é de precisão, não de gravidade.

    filtrar(ehEstrutura).forEach((el, i) => {
      const alvo = buscar(el.id);
      if (!alvo) return;
      linha.to(alvo, {
        x: 0, y: 0, rotation: 0, scale: 1, opacity: 1,
        duration: 0.85, ease: 'power3.out',
        onStart: () => som?.tocarImpacto(600 + i * 60),
      }, t.estrutura + i * t.passoEstrutura);
    });

    filtrar((id) => ehNo(id) || ehSol(id)).forEach((el, i) => {
      const alvo = buscar(el.id);
      if (!alvo) return;
      const sol = ehSol(el.id);
      linha.to(alvo, {
        x: 0, y: 0, rotation: 0, scale: 1, opacity: 1,
        duration: sol ? 1.1 : 0.75,
        ease: sol ? 'back.out(1.5)' : 'power3.out',
        onStart: () => som?.tocarImpacto(sol ? 900 : 700),
      }, t.nos + i * t.passoNos);
    });

    filtrar(ehLetra).forEach((el, i) => {
      const alvo = buscar(el.id);
      if (!alvo) return;
      linha.to(alvo, {
        x: 0, y: 0, rotation: 0, scale: 1, opacity: 1,
        duration: 0.7, ease: 'back.out(1.3)',
        onStart: () => som?.tocarImpacto(800 + i * 80),
      }, t.letras + i * t.passoLetras);
    });
  }

  // --- Legenda, filete e pulso de conclusão -------------------------------
  if (legenda) {
    linha.to(legenda, {
      opacity: 1, y: 0,
      duration: estilo === 'caindo' ? 0.6 : 0.7,
      ease: estilo === 'caindo' ? 'bounce.out' : 'power2.out',
    }, t.legenda);

    if (filete) {
      linha.to(filete, {
        scaleX: 1,
        duration: estilo === 'caindo' ? 0.5 : 0.6,
        ease: 'power3.inOut',
      }, t.filete);
    }
  }

  if (viewport) {
    linha.to(viewport, {
      scale: estilo === 'caindo' ? 1.03 : 1.02,
      duration: estilo === 'caindo' ? 0.22 : 0.25,
      yoyo: true, repeat: 1, ease: 'sine.inOut',
    }, t.pulso);
  }

  return linha;
}

/**
 * Posiciona a marca no estado final, sem animar.
 * Use quando o usuário pedir movimento reduzido (prefers-reduced-motion).
 */
export function montarSemAnimacao(gsap, { raiz, formato = 'horizontal', legenda = null }) {
  const dados = LOGOS[formato];
  if (!dados || !raiz) return;

  dados.elementos.forEach((el) => {
    const alvo = raiz.querySelector(`#${escaparId(el.id)}`);
    if (alvo) gsap.set(alvo, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
  });

  if (legenda) {
    gsap.set(legenda, { opacity: 1, y: 0 });
    const filete = legenda.querySelector('.suape-filete');
    if (filete) gsap.set(filete, { scaleX: 1 });
  }
}

export { CORES, LOGOS };

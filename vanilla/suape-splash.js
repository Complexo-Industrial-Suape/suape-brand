/* ==========================================================================
   SUAPE — Splash screen para projetos sem framework
   --------------------------------------------------------------------------
   Para HTML estático, PHP, Django, Rails — qualquer coisa que não seja React.

   Uso mínimo:

     <link rel="stylesheet" href="suape-brand/core/tokens.css">
     <link rel="stylesheet" href="suape-brand/core/splash.css">
     <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
     <script type="module">
       import { exibirSplash } from './suape-brand/vanilla/suape-splash.js';
       exibirSplash();
     </script>

   A splash se injeta no <body>, roda e se remove sozinha. Nada mais a fazer.
   ========================================================================== */

import { montarSVG, criarTimeline, montarSemAnimacao } from '../core/animacao.js';
import { GerenciadorDeSom } from '../core/som.js';

const PADROES = {
  formato: 'horizontal',
  estilo: 'caindo',
  tema: 'branco',
  velocidade: 1,
  som: false,
  legenda: true,
  permitirPular: false,
  umaVezPorSessao: false,
  chaveSessao: 'suape_splash_exibida',
  duracaoSaida: 600,
  aoFinalizar: null,
};

const TEMAS = {
  branco: '',
  offwhite: 'suape-splash--offwhite',
  escuro: 'suape-splash--escuro',
  transparente: 'suape-splash--transparente',
};

/** O usuário pediu para reduzir animações no sistema? */
function movimentoReduzido() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Exibe a splash screen da marca.
 *
 * @param {object} [opcoes]
 * @param {'horizontal'|'quadrado'} [opcoes.formato='horizontal']
 * @param {'caindo'|'convergencia'} [opcoes.estilo='caindo']
 * @param {'branco'|'offwhite'|'escuro'|'transparente'} [opcoes.tema='branco']
 * @param {number}   [opcoes.velocidade=1]
 * @param {boolean}  [opcoes.som=false]           Só funciona após interação do usuário
 * @param {boolean}  [opcoes.legenda=true]
 * @param {boolean}  [opcoes.permitirPular=false]
 * @param {boolean}  [opcoes.umaVezPorSessao=false]
 * @param {string}   [opcoes.chaveSessao]
 * @param {number}   [opcoes.duracaoSaida=600]
 * @param {Function} [opcoes.aoFinalizar]
 * @returns {{ encerrar: () => void } | null} null se foi pulada por sessão
 */
export function exibirSplash(opcoes = {}) {
  const cfg = { ...PADROES, ...opcoes };

  if (typeof window === 'undefined' || typeof document === 'undefined') return null;

  if (cfg.umaVezPorSessao) {
    try {
      if (sessionStorage.getItem(cfg.chaveSessao)) {
        cfg.aoFinalizar?.();
        return null;
      }
      sessionStorage.setItem(cfg.chaveSessao, '1');
    } catch {
      // sessionStorage indisponível (modo privado, cookies bloqueados):
      // seguir exibindo é melhor que quebrar a abertura.
    }
  }

  if (typeof gsap === 'undefined') {
    console.error('[suape] GSAP não encontrado. Carregue o GSAP antes da splash.');
    cfg.aoFinalizar?.();
    return null;
  }

  // --- Estrutura ----------------------------------------------------------
  const sobreposicao = document.createElement('div');
  sobreposicao.className = `suape-splash ${TEMAS[cfg.tema] || ''}`.trim();
  sobreposicao.setAttribute('role', 'status');
  sobreposicao.setAttribute('aria-live', 'polite');
  sobreposicao.setAttribute('aria-label', 'Carregando');

  const palco = document.createElement('div');
  palco.className = 'suape-palco';

  const viewport = document.createElement('div');
  viewport.className =
    `suape-viewport ${cfg.formato === 'quadrado' ? 'suape-viewport--quadrado' : ''}`.trim();
  viewport.innerHTML = montarSVG(cfg.formato);
  palco.appendChild(viewport);

  let legenda = null;
  if (cfg.legenda) {
    legenda = document.createElement('div');
    legenda.className = 'suape-legenda';
    legenda.innerHTML =
      '<h2 class="suape-legenda__titulo">SUAPE</h2>' +
      '<p class="suape-legenda__subtitulo">COORDENADORIA DE INOVAÇÃO</p>' +
      '<div class="suape-filete"></div>';
    palco.appendChild(legenda);
  }

  sobreposicao.appendChild(palco);
  document.body.appendChild(sobreposicao);

  const som = cfg.som ? new GerenciadorDeSom(false) : null;
  let encerrada = false;

  const sair = () => {
    if (encerrada) return;
    encerrada = true;
    sobreposicao.classList.add('suape-splash--saindo');
    setTimeout(() => {
      sobreposicao.remove();
      som?.encerrar();
      cfg.aoFinalizar?.();
    }, cfg.duracaoSaida);
  };

  if (cfg.permitirPular) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'suape-splash__pular';
    botao.textContent = 'Pular';
    botao.addEventListener('click', () => {
      linha?.kill();
      sair();
    });
    sobreposicao.appendChild(botao);
  }

  // --- Animação -----------------------------------------------------------
  let linha = null;

  if (movimentoReduzido()) {
    // Marca montada, sem queda. Fica visível o tempo suficiente para ser lida.
    montarSemAnimacao(gsap, { raiz: viewport, formato: cfg.formato, legenda });
    setTimeout(sair, 900);
  } else {
    linha = criarTimeline(gsap, {
      raiz: viewport,
      viewport,
      legenda,
      cartao: palco,
      formato: cfg.formato,
      estilo: cfg.estilo,
      velocidade: cfg.velocidade,
      som,
      aoCompletar: () => setTimeout(sair, 300),
    });
  }

  return {
    encerrar: () => {
      linha?.kill();
      sair();
    },
  };
}

export { montarSVG, criarTimeline, GerenciadorDeSom };
export default exibirSplash;

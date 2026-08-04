import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';

import { montarSVG, criarTimeline, montarSemAnimacao } from '../core/animacao.js';
import { GerenciadorDeSom } from '../core/som.js';
import type { MarcaAnimadaProps } from './tipos';

import '../core/splash.css';

export interface MarcaAnimadaRef {
  reproduzir: () => void;
  pausar: () => void;
  reiniciar: () => void;
  /** Timeline GSAP crua, para integrações avançadas. */
  linhaDoTempo: () => gsap.core.Timeline | null;
}

const CLASSE_TEMA: Record<string, string> = {
  branco: '',
  offwhite: 'suape-splash--offwhite',
  escuro: 'suape-splash--escuro',
  transparente: 'suape-splash--transparente',
};

function prefereMovimentoReduzido() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Montagem animada da marca SUAPE.
 *
 * Renderiza o SVG e conduz a timeline GSAP. Para a tela de abertura completa
 * (sobreposição de tela cheia com saída automática) use `SuapeSplash`, que
 * envolve este componente.
 */
export const MarcaAnimada = forwardRef<MarcaAnimadaRef, MarcaAnimadaProps>(
  function MarcaAnimada(
    {
      formato = 'horizontal',
      estilo = 'caindo',
      tema = 'branco',
      velocidade = 1,
      reproduzirAutomaticamente = true,
      repetir = false,
      som = false,
      legenda = true,
      controles = false,
      aoFinalizar,
      className = '',
      style,
    },
    ref,
  ) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const legendaRef = useRef<HTMLDivElement>(null);
    const palcoRef = useRef<HTMLDivElement>(null);
    const linhaRef = useRef<gsap.core.Timeline | null>(null);
    const somRef = useRef<GerenciadorDeSom | null>(null);
    const repetirTimerRef = useRef<number | null>(null);

    // aoFinalizar entra em ref para não reconstruir a timeline a cada render do
    // pai — uma função inline como prop mudaria de identidade toda vez.
    const aoFinalizarRef = useRef(aoFinalizar);
    aoFinalizarRef.current = aoFinalizar;

    const [reproduzindo, setReproduzindo] = useState(reproduzirAutomaticamente);
    const [mudo, setMudo] = useState(!som);

    useEffect(() => {
      somRef.current = new GerenciadorDeSom(!som);
      return () => {
        somRef.current?.encerrar();
        somRef.current = null;
      };
    }, [som]);

    useEffect(() => {
      if (somRef.current) somRef.current.mudo = mudo;
    }, [mudo]);

    useImperativeHandle(ref, () => ({
      reproduzir: () => {
        const linha = linhaRef.current;
        if (!linha) return;
        if (linha.progress() >= 1) linha.restart();
        else linha.play();
        setReproduzindo(true);
      },
      pausar: () => {
        linhaRef.current?.pause();
        setReproduzindo(false);
      },
      reiniciar: () => {
        linhaRef.current?.restart();
        setReproduzindo(true);
      },
      linhaDoTempo: () => linhaRef.current,
    }));

    // --- Construção da timeline -------------------------------------------
    useEffect(() => {
      const viewport = viewportRef.current;
      if (!viewport) return;

      linhaRef.current?.kill();
      linhaRef.current = null;

      // Movimento reduzido: mostra a marca montada e conclui de imediato.
      if (prefereMovimentoReduzido()) {
        montarSemAnimacao(gsap, {
          raiz: viewport,
          formato,
          legenda: legendaRef.current,
        });
        setReproduzindo(false);
        aoFinalizarRef.current?.();
        return;
      }

      const linha = criarTimeline(gsap, {
        raiz: viewport,
        viewport,
        legenda: legenda ? legendaRef.current : null,
        cartao: palcoRef.current,
        formato,
        estilo,
        velocidade,
        pausada: !reproduzirAutomaticamente,
        som: somRef.current,
        aoCompletar: () => {
          setReproduzindo(false);
          aoFinalizarRef.current?.();
          if (repetir) {
            repetirTimerRef.current = window.setTimeout(() => {
              linha.restart();
              setReproduzindo(true);
            }, 800);
          }
        },
      });

      linhaRef.current = linha;

      return () => {
        if (repetirTimerRef.current) {
          window.clearTimeout(repetirTimerRef.current);
          repetirTimerRef.current = null;
        }
        linha.kill();
        linhaRef.current = null;
      };
    }, [formato, estilo, velocidade, reproduzirAutomaticamente, repetir, legenda]);

    // --- Controles ---------------------------------------------------------
    const alternarReproducao = useCallback(() => {
      const linha = linhaRef.current;
      if (!linha) return;
      // O clique é o gesto que autoriza o áudio no navegador.
      somRef.current?.iniciar();

      if (linha.progress() >= 1) {
        linha.restart();
        setReproduzindo(true);
      } else if (linha.paused()) {
        linha.play();
        setReproduzindo(true);
      } else {
        linha.pause();
        setReproduzindo(false);
      }
    }, []);

    const reiniciar = useCallback(() => {
      somRef.current?.iniciar();
      linhaRef.current?.restart();
      setReproduzindo(true);
    }, []);

    const classes = [
      'suape-palco',
      CLASSE_TEMA[tema] || '',
      className,
    ].filter(Boolean).join(' ');

    return (
      <div ref={palcoRef} className={classes} style={style}>
        <div
          ref={viewportRef}
          className={`suape-viewport${formato === 'quadrado' ? ' suape-viewport--quadrado' : ''}`}
          // O SVG vem do módulo de dados do próprio kit, gerado a partir dos
          // arquivos oficiais — não há entrada de usuário envolvida.
          dangerouslySetInnerHTML={{ __html: montarSVG(formato) }}
        />

        {legenda && (
          <div ref={legendaRef} className="suape-legenda">
            <h2 className="suape-legenda__titulo">SUAPE</h2>
            <p className="suape-legenda__subtitulo">COORDENADORIA DE INOVAÇÃO</p>
            <div className="suape-filete" />
          </div>
        )}

        {controles && (
          <div className="suape-palco__controles">
            <button type="button" className="suape-btn suape-btn--contorno suape-btn--pequeno" onClick={alternarReproducao}>
              {reproduzindo ? 'Pausar' : 'Reproduzir'}
            </button>
            <button type="button" className="suape-btn suape-btn--sutil suape-btn--pequeno" onClick={reiniciar}>
              Reiniciar
            </button>
            <button
              type="button"
              className="suape-btn suape-btn--sutil suape-btn--pequeno"
              onClick={() => setMudo((m) => !m)}
              aria-pressed={!mudo}
            >
              Som: {mudo ? 'desligado' : 'ligado'}
            </button>
          </div>
        )}
      </div>
    );
  },
);

export default MarcaAnimada;

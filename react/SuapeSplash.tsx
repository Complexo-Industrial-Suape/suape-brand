import { useCallback, useEffect, useRef, useState, version as reactVersion } from 'react';

import { MarcaAnimada } from './MarcaAnimada';
import type { EnvolverComSplashProps, SplashProps } from './tipos';

import '../core/splash.css';

const CLASSE_TEMA: Record<string, string> = {
  branco: '',
  offwhite: 'suape-splash--offwhite',
  escuro: 'suape-splash--escuro',
  transparente: 'suape-splash--transparente',
};

/* React 19 tipa `inert` como boolean e emite aviso ao receber string vazia;
   React 18 não conhece `inert` como booleano e exige string vazia no atributo. */
const IS_REACT_19 = Number.parseInt(reactVersion.split('.')[0] ?? '18', 10) >= 19;
const INERTE: Record<string, unknown> = { inert: IS_REACT_19 ? true : '' };

/**
 * Tela de abertura institucional.
 *
 * Sobreposição de tela cheia com a montagem animada da marca. Ao terminar,
 * some sozinha e chama `aoFinalizar`. Quem controla a permanência na tela é o
 * componente pai — normalmente via estado, ou usando `EnvolverComSplash`.
 */
export function SuapeSplash({
  formato = 'horizontal',
  estilo = 'caindo',
  tema = 'branco',
  velocidade = 1,
  som = false,
  legenda = true,
  permitirPular = false,
  duracaoSaida = 600,
  aoFinalizar,
  className = '',
}: SplashProps) {
  const [saindo, setSaindo] = useState(false);
  // Guarda contra chamadas duplas: pular e concluir podem disparar juntos.
  const encerradaRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const aoFinalizarRef = useRef(aoFinalizar);
  aoFinalizarRef.current = aoFinalizar;

  const encerrar = useCallback(() => {
    if (encerradaRef.current) return;
    encerradaRef.current = true;
    setSaindo(true);
    timerRef.current = window.setTimeout(() => {
      aoFinalizarRef.current?.();
    }, duracaoSaida);
  }, [duracaoSaida]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const aoConcluirAnimacao = useCallback(() => {
    // Respiro para a marca completa ser lida antes de sair.
    timerRef.current = window.setTimeout(encerrar, 300);
  }, [encerrar]);

  const classes = [
    'suape-splash',
    CLASSE_TEMA[tema] || '',
    saindo ? 'suape-splash--saindo' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} role="status" aria-live="polite" aria-label="Carregando">
      <MarcaAnimada
        formato={formato}
        estilo={estilo}
        tema="transparente"
        velocidade={velocidade}
        som={som}
        legenda={legenda}
        aoFinalizar={aoConcluirAnimacao}
      />

      {permitirPular && (
        <button type="button" className="suape-splash__pular" onClick={encerrar}>
          Pular
        </button>
      )}
    </div>
  );
}

/**
 * Envolve a aplicação e exibe a abertura antes de revelar o conteúdo.
 *
 *   <EnvolverComSplash umaVezPorSessao>
 *     <App />
 *   </EnvolverComSplash>
 */
export function EnvolverComSplash({
  children,
  umaVezPorSessao = false,
  chaveSessao = 'suape_splash_exibida',
  aoFinalizar,
  ...resto
}: EnvolverComSplashProps) {
  // Decidido na primeira renderização: alternar depois causaria um flash da
  // splash sobre a aplicação já montada.
  const [exibindo, setExibindo] = useState(() => {
    if (!umaVezPorSessao) return true;
    try {
      return !sessionStorage.getItem(chaveSessao);
    } catch {
      // sessionStorage indisponível (modo privado, cookies bloqueados).
      // Exibir é o comportamento seguro.
      return true;
    }
  });

  const concluir = useCallback(() => {
    if (umaVezPorSessao) {
      try {
        sessionStorage.setItem(chaveSessao, '1');
      } catch {
        /* sem persistência: a splash aparece de novo, sem prejuízo funcional */
      }
    }
    setExibindo(false);
    aoFinalizar?.();
  }, [umaVezPorSessao, chaveSessao, aoFinalizar]);

  return (
    <>
      {exibindo && <SuapeSplash {...resto} aoFinalizar={concluir} />}
      {/*
        `inert` enquanto a splash está no ar: a sobreposição bloqueia o mouse,
        mas sem isto o Tab continua alcançando os controles por baixo — a pessoa
        navegando por teclado move o foco para algo que não consegue ver.
        Também tira o conteúdo da árvore de acessibilidade, evitando que um
        leitor de tela anuncie a aplicação enquanto a abertura ainda roda.
      */}
      <div {...(exibindo ? INERTE : {})} style={{ display: 'contents' }}>
        {children}
      </div>
    </>
  );
}

export default SuapeSplash;

/* ==========================================================================
   SUAPE — Cabeçalho e rodapé institucionais
   --------------------------------------------------------------------------
   As duas peças que aparecem em toda tela de todo sistema. Padronizá-las é o
   que faz sistemas diferentes parecerem da mesma instituição.
   ========================================================================== */

import type { HTMLAttributes, ReactNode } from 'react';

import { SuapeLogo } from './SuapeLogo';
import '../core/componentes.css';

const juntar = (...partes: Array<string | false | null | undefined>) =>
  partes.filter(Boolean).join(' ');

export interface ItemNavegacao {
  rotulo: string;
  href: string;
  /** Marca o item como página atual (visual + aria-current). */
  atual?: boolean;
}

export interface CabecalhoProps extends HTMLAttributes<HTMLElement> {
  /** Nome do sistema, à direita da logo. */
  titulo?: string;
  itens?: ItemNavegacao[];
  /** Conteúdo à direita — busca, menu do usuário, notificações. */
  acoes?: ReactNode;
  /**
   * Fundo azul institucional. A logo passa a monocromática branca
   * automaticamente, conforme o manual. @default 'claro'
   */
  variante?: 'claro' | 'azul';
}

export function SuapeCabecalho({
  titulo,
  itens = [],
  acoes,
  variante = 'claro',
  className,
  ...resto
}: CabecalhoProps) {
  return (
    <header
      className={juntar('suape-cabecalho', variante === 'azul' && 'suape-cabecalho--azul', className)}
      {...resto}
    >
      <div className="suape-cabecalho__marca">
        <SuapeLogo formato="horizontal" altura={34} className="suape-cabecalho__logo" />
        {titulo && (
          <>
            <span className="suape-cabecalho__divisor" aria-hidden="true" />
            <h1 className="suape-cabecalho__titulo">{titulo}</h1>
          </>
        )}
      </div>

      {itens.length > 0 && (
        <nav className="suape-cabecalho__navegacao" aria-label="Navegação principal">
          {itens.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="suape-cabecalho__link"
              aria-current={item.atual ? 'page' : undefined}
            >
              {item.rotulo}
            </a>
          ))}
        </nav>
      )}

      {acoes && <div className="suape-cabecalho__acoes">{acoes}</div>}
    </header>
  );
}

export interface RodapeProps extends HTMLAttributes<HTMLElement> {
  /** Texto à direita. Padrão: assinatura da Coordenadoria com o ano corrente. */
  assinatura?: ReactNode;
  variante?: 'claro' | 'azul';
}

export function SuapeRodape({
  assinatura,
  variante = 'claro',
  className,
  children,
  ...resto
}: RodapeProps) {
  const padrao = `© ${new Date().getFullYear()} SUAPE — Coordenadoria de Inovação`;

  return (
    <footer
      className={juntar('suape-rodape', variante === 'azul' && 'suape-rodape--azul', className)}
      {...resto}
    >
      <div className="suape-rodape__conteudo">
        <SuapeLogo formato="horizontal" altura={30} className="suape-rodape__logo" />
        {children}
        <span className="suape-rodape__assinatura">{assinatura ?? padrao}</span>
      </div>
    </footer>
  );
}

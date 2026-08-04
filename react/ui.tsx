/* ==========================================================================
   SUAPE — Componentes de interface (React)
   --------------------------------------------------------------------------
   Invólucros finos sobre as classes de ../core/componentes.css. Toda a
   aparência mora no CSS; aqui só há composição de classes e acessibilidade.

   Consequência prática: funciona com ou sem Tailwind, e a mesma marca sai
   idêntica em projetos HTML e PHP usando as classes diretamente.

   Todos aceitam `className` e repassam os atributos nativos do elemento, então
   dá para estender sem precisar bifurcar o componente.
   ========================================================================== */

import { forwardRef, useId } from 'react';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

import '../core/componentes.css';

const juntar = (...partes: Array<string | false | null | undefined>) =>
  partes.filter(Boolean).join(' ');

/* ==========================================================================
   Botão
   ========================================================================== */

export type VarianteBotao = 'primario' | 'destaque' | 'contorno' | 'sutil' | 'perigo';
export type TamanhoBotao = 'pequeno' | 'medio' | 'grande';

export interface BotaoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** @default 'primario' */
  variante?: VarianteBotao;
  /** @default 'medio' */
  tamanho?: TamanhoBotao;
  /** Ocupa toda a largura disponível. */
  bloco?: boolean;
}

export const SuapeBotao = forwardRef<HTMLButtonElement, BotaoProps>(
  function SuapeBotao(
    { variante = 'primario', tamanho = 'medio', bloco = false, className, type = 'button', ...resto },
    ref,
  ) {
    return (
      <button
        ref={ref}
        // Sem type explícito, um <button> dentro de <form> envia o formulário.
        type={type}
        className={juntar(
          'suape-btn',
          `suape-btn--${variante}`,
          tamanho !== 'medio' && `suape-btn--${tamanho}`,
          bloco && 'suape-btn--bloco',
          className,
        )}
        {...resto}
      />
    );
  },
);

/** Mesma aparência do botão, para navegação de verdade (usa <a>). */
export interface BotaoLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  bloco?: boolean;
}

export const SuapeBotaoLink = forwardRef<HTMLAnchorElement, BotaoLinkProps>(
  function SuapeBotaoLink(
    { variante = 'primario', tamanho = 'medio', bloco = false, className, ...resto },
    ref,
  ) {
    return (
      <a
        ref={ref}
        className={juntar(
          'suape-btn',
          `suape-btn--${variante}`,
          tamanho !== 'medio' && `suape-btn--${tamanho}`,
          bloco && 'suape-btn--bloco',
          className,
        )}
        {...resto}
      />
    );
  },
);

/* ==========================================================================
   Cartão
   ========================================================================== */

export interface CartaoProps extends HTMLAttributes<HTMLDivElement> {
  /** @default 'plano' */
  variante?: 'plano' | 'elevado';
  /** Fio azul → amarelo no topo. Use com parcimônia, em destaques. */
  assinado?: boolean;
}

export function SuapeCartao({
  variante = 'plano',
  assinado = false,
  className,
  ...resto
}: CartaoProps) {
  return (
    <div
      className={juntar(
        'suape-cartao',
        variante === 'elevado' && 'suape-cartao--elevado',
        assinado && 'suape-cartao--assinado',
        className,
      )}
      {...resto}
    />
  );
}

export interface CabecalhoCartaoProps extends HTMLAttributes<HTMLDivElement> {
  titulo: ReactNode;
  descricao?: ReactNode;
  /** Conteúdo alinhado à direita — ações, etiquetas. */
  acoes?: ReactNode;
}

export function SuapeCartaoCabecalho({
  titulo,
  descricao,
  acoes,
  className,
  ...resto
}: CabecalhoCartaoProps) {
  return (
    <div className={juntar('suape-cartao__cabecalho', className)} {...resto}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <h3 className="suape-cartao__titulo">{titulo}</h3>
          {descricao && <p className="suape-cartao__descricao">{descricao}</p>}
        </div>
        {acoes}
      </div>
    </div>
  );
}

export function SuapeCartaoCorpo({ className, ...resto }: HTMLAttributes<HTMLDivElement>) {
  return <div className={juntar('suape-cartao__corpo', className)} {...resto} />;
}

export function SuapeCartaoRodape({ className, ...resto }: HTMLAttributes<HTMLDivElement>) {
  return <div className={juntar('suape-cartao__rodape', className)} {...resto} />;
}

/* ==========================================================================
   Campos de formulário
   ========================================================================== */

interface BaseCampo {
  rotulo?: ReactNode;
  ajuda?: ReactNode;
  /** Mensagem de erro. Presente, marca o campo como inválido para leitores de tela. */
  erro?: ReactNode;
  obrigatorio?: boolean;
  className?: string;
}

/** Amarra rótulo, ajuda e erro ao controle via aria-describedby. */
function useIdsCampo(idExterno?: string) {
  const gerado = useId();
  const id = idExterno ?? gerado;
  return { id, idAjuda: `${id}-ajuda`, idErro: `${id}-erro` };
}

export interface EntradaProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>, BaseCampo {}

export const SuapeEntrada = forwardRef<HTMLInputElement, EntradaProps>(
  function SuapeEntrada({ rotulo, ajuda, erro, obrigatorio, className, id: idProp, ...resto }, ref) {
    const { id, idAjuda, idErro } = useIdsCampo(idProp);
    const descrito = [ajuda && idAjuda, erro && idErro].filter(Boolean).join(' ');

    return (
      <div className={juntar('suape-campo', className)}>
        {rotulo && (
          <label className="suape-campo__rotulo" htmlFor={id}>
            {rotulo}
            {obrigatorio && <span className="suape-campo__obrigatorio" aria-hidden="true">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className="suape-entrada"
          required={obrigatorio}
          aria-invalid={erro ? true : undefined}
          aria-describedby={descrito || undefined}
          {...resto}
        />
        {ajuda && <span id={idAjuda} className="suape-campo__ajuda">{ajuda}</span>}
        {erro && <span id={idErro} className="suape-campo__erro">{erro}</span>}
      </div>
    );
  },
);

export interface AreaTextoProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>, BaseCampo {}

export const SuapeAreaTexto = forwardRef<HTMLTextAreaElement, AreaTextoProps>(
  function SuapeAreaTexto({ rotulo, ajuda, erro, obrigatorio, className, id: idProp, ...resto }, ref) {
    const { id, idAjuda, idErro } = useIdsCampo(idProp);
    const descrito = [ajuda && idAjuda, erro && idErro].filter(Boolean).join(' ');

    return (
      <div className={juntar('suape-campo', className)}>
        {rotulo && (
          <label className="suape-campo__rotulo" htmlFor={id}>
            {rotulo}
            {obrigatorio && <span className="suape-campo__obrigatorio" aria-hidden="true">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className="suape-area-texto"
          required={obrigatorio}
          aria-invalid={erro ? true : undefined}
          aria-describedby={descrito || undefined}
          {...resto}
        />
        {ajuda && <span id={idAjuda} className="suape-campo__ajuda">{ajuda}</span>}
        {erro && <span id={idErro} className="suape-campo__erro">{erro}</span>}
      </div>
    );
  },
);

export interface SelecaoProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'>, BaseCampo {}

export const SuapeSelecao = forwardRef<HTMLSelectElement, SelecaoProps>(
  function SuapeSelecao({ rotulo, ajuda, erro, obrigatorio, className, id: idProp, children, ...resto }, ref) {
    const { id, idAjuda, idErro } = useIdsCampo(idProp);
    const descrito = [ajuda && idAjuda, erro && idErro].filter(Boolean).join(' ');

    return (
      <div className={juntar('suape-campo', className)}>
        {rotulo && (
          <label className="suape-campo__rotulo" htmlFor={id}>
            {rotulo}
            {obrigatorio && <span className="suape-campo__obrigatorio" aria-hidden="true">*</span>}
          </label>
        )}
        <select
          ref={ref}
          id={id}
          className="suape-selecao"
          required={obrigatorio}
          aria-invalid={erro ? true : undefined}
          aria-describedby={descrito || undefined}
          {...resto}
        >
          {children}
        </select>
        {ajuda && <span id={idAjuda} className="suape-campo__ajuda">{ajuda}</span>}
        {erro && <span id={idErro} className="suape-campo__erro">{erro}</span>}
      </div>
    );
  },
);

/* ==========================================================================
   Etiqueta
   ========================================================================== */

export interface EtiquetaProps extends HTMLAttributes<HTMLSpanElement> {
  /** @default 'padrao' */
  variante?: 'padrao' | 'destaque' | 'sucesso' | 'erro' | 'neutra';
}

export function SuapeEtiqueta({ variante = 'padrao', className, ...resto }: EtiquetaProps) {
  return (
    <span
      className={juntar(
        'suape-etiqueta',
        variante !== 'padrao' && `suape-etiqueta--${variante}`,
        className,
      )}
      {...resto}
    />
  );
}

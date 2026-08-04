import { montarSVG } from '../core/animacao.js';
import type { LogoProps } from './tipos';

/**
 * Logo institucional estática, sem animação.
 *
 * Para cabeçalhos, rodapés, cartões e documentos. O SVG é embutido no HTML
 * (não é `<img>`), o que permite recolorir as peças via CSS — é assim que a
 * versão monocromática branca funciona.
 */
export function SuapeLogo({
  formato = 'horizontal',
  altura = '40px',
  monocromatica = false,
  alt,
  className = '',
  style,
}: LogoProps) {
  const rotulo =
    alt ??
    (formato === 'quadrado'
      ? 'Coordenadoria de Inovação de Suape'
      : 'SUAPE — Coordenadoria de Inovação');

  const classes = [
    'suape-logo',
    monocromatica ? 'suape-em-azul' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <span
      className={classes}
      role="img"
      aria-label={rotulo}
      style={{
        display: 'inline-flex',
        height: typeof altura === 'number' ? `${altura}px` : altura,
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: montarSVG(formato) }}
    />
  );
}

export default SuapeLogo;

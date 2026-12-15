import { type CSSProperties, Fragment } from 'react';
import { cx } from '@/lib/cx';
import { type Token, tokenize } from '@/lib/highlight';
import { heroCode } from './heroCode';

const tokenClass: Record<Token['kind'], string | undefined> = {
  keyword: 'text-azul/45',
  tag: 'text-azul/45',
  string: 'text-tinta/35',
  comment: 'italic',
  plain: undefined,
};

function Code({ source }: { source: string }) {
  return tokenize(source).map((token, i) => {
    const className = tokenClass[token.kind];
    return className ? (
      <span key={i} className={className}>
        {token.text}
      </span>
    ) : (
      <Fragment key={i}>{token.text}</Fragment>
    );
  });
}

// Cada columna sube a su ritmo y arranca desfasada, para que no se muevan en bloque.
const columns = [
  { duration: '90s', delay: '0s' },
  { duration: '70s', delay: '-25s' },
];

/**
 * Código real del sitio, muy tenue, que sube despacio en la mitad derecha del hero
 * (detrás de todo, pero más tenue, en pantallas angostas), como en un editor.
 * Va duplicado para que el desplazamiento (hasta -50 %) empalme sin salto.
 */
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      data-nosnippet
      className="hero-code pointer-events-none absolute inset-y-0 right-0 left-0 grid gap-12 overflow-hidden px-4 select-none md:left-[44%] md:grid-cols-2 md:px-8 xl:px-12"
    >
      {heroCode.map((source, i) => (
        <div key={i} className={cx('overflow-hidden', i > 0 && 'hidden md:block')}>
          <pre
            data-hero-code
            className="hero-code-scroll font-mono text-[0.8125rem] leading-[1.8] text-tinta/20"
            style={{ '--duration': columns[i].duration, animationDelay: columns[i].delay } as CSSProperties}
          >
            <Code source={source} />
            {'\n\n'}
            <Code source={source} />
            {'\n\n'}
          </pre>
        </div>
      ))}
    </div>
  );
}

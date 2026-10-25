'use client';

import { type CSSProperties, Fragment, type ReactNode, type RefObject } from 'react';
import { useInView } from '@/hooks/useInView';

type Props = {
  as: 'h1' | 'h2';
  id?: string;
  /** Para medir el título desde afuera (por ejemplo, con una cota). */
  ref?: RefObject<HTMLHeadingElement | null>;
  lines: ReactNode[];
  /** Entra al cargar la página, sin esperar a JavaScript (para lo que está arriba de todo). */
  immediate?: boolean;
  className?: string;
};

/**
 * Título que entra línea por línea, cada una desde abajo de su propia máscara.
 * Entre líneas queda un espacio para que el nombre accesible se lea corrido.
 */
export function RevealText({ as: Tag, id, ref: externalRef, lines, immediate, className }: Props) {
  const [ref, inView] = useInView<HTMLHeadingElement>({ ref: externalRef });

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal="lines"
      data-immediate={immediate ? '' : undefined}
      data-visible={immediate || inView ? 'true' : undefined}
      className={className}
    >
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="reveal-line" style={{ '--i': i } as CSSProperties}>
            <span className="reveal-line-inner">{line}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}

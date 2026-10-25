'use client';

import { type CSSProperties, Fragment, type ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

type Props = {
  as: 'h1' | 'h2';
  id?: string;
  lines: ReactNode[];
  className?: string;
};

/**
 * Título que entra línea por línea, cada una desde abajo de su propia máscara.
 * Entre líneas queda un espacio para que el nombre accesible se lea corrido.
 */
export function RevealText({ as: Tag, id, lines, className }: Props) {
  const [ref, inView] = useInView<HTMLHeadingElement>();

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal="lines"
      data-visible={inView ? 'true' : undefined}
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

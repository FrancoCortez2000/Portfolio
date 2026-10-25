'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

type Props = {
  as?: 'div' | 'li' | 'p' | 'article';
  /** Retraso de la entrada, en milisegundos. */
  delay?: number;
  className?: string;
  children: ReactNode;
};

/** Aparece con un fundido corto la primera vez que entra en pantalla (ver globals.css). */
export function Reveal({ as: Tag = 'div', delay, className, children }: Props) {
  const [ref, inView] = useInView<HTMLElement>();
  const style = delay ? ({ '--delay': `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag
      ref={ref as never}
      data-reveal="fade"
      data-visible={inView ? 'true' : undefined}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}

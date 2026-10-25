'use client';

import { type RefObject, useEffect, useState } from 'react';
import { cx } from '@/lib/cx';

type Props = {
  targetRef: RefObject<HTMLElement | null>;
  kind: 'width' | 'font-size';
  label?: string;
  className?: string;
};

/**
 * Cota de plano con la medida real del elemento: su ancho o su cuerpo tipográfico.
 * Se actualiza con cada cambio de tamaño; queda vacía hasta que el cliente mide.
 */
export function Dimension({ targetRef, kind, label, className }: Props) {
  const [text, setText] = useState('');

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    // ResizeObserver también avisa apenas empieza a observar: esa es la primera medida.
    const observer = new ResizeObserver(([entry]) => {
      if (kind === 'width') {
        const width = entry.borderBoxSize?.[0]?.inlineSize ?? entry.contentRect.width;
        setText(`↔ ${Math.round(width)} PX`);
      } else {
        const size = Number.parseFloat(getComputedStyle(target).fontSize);
        setText(`${label ?? target.tagName} · ${Math.round(size)} PX`);
      }
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef, kind, label]);

  return (
    <span
      aria-hidden="true"
      data-testid={`dimension-${kind}`}
      className={cx('font-mono text-[0.6875rem] tracking-[0.14em] text-azul uppercase', className)}
    >
      {text}
    </span>
  );
}

import type { CSSProperties } from 'react';
import { cx } from '@/lib/cx';

type Props = {
  /** Las líneas se dibujan de arriba hacia abajo al cargar (ver globals.css). */
  draw?: boolean;
  faint?: boolean;
  className?: string;
};

/** Retícula de plano: 4 columnas en móvil, 12 desde md, alineadas con el contenedor. */
export function GridLines({ draw = false, faint = false, className }: Props) {
  return (
    <div aria-hidden="true" className={cx('pointer-events-none absolute inset-0', className)}>
      <div className="mx-auto grid h-full max-w-360 grid-cols-4 px-4 md:grid-cols-12 md:px-8">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            data-draw={draw ? '' : undefined}
            style={{ '--i': i } as CSSProperties}
            className={cx(
              'grid-line border-l border-linea',
              i >= 4 && 'hidden md:block',
              i === 3 && 'border-r md:border-r-0',
              i === 11 && 'border-r',
              faint && 'opacity-50',
            )}
          />
        ))}
      </div>
    </div>
  );
}

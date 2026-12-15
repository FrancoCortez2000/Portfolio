import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

type Props = {
  href: string;
  /** `solid`: botón lleno, la acción principal. `text`: enlace con flecha, la secundaria. */
  variant: 'solid' | 'text';
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ href, variant, className, children }: Props) {
  if (variant === 'solid') {
    return (
      <a
        href={href}
        className={cx(
          'inline-flex items-center justify-center rounded-full bg-tinta px-7 py-4 font-medium text-papel transition-colors duration-300 ease-plano hover:bg-azul',
          className,
        )}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={cx(
        'group inline-flex items-center gap-2 py-4 font-medium transition-colors duration-300 ease-plano hover:text-azul',
        className,
      )}
    >
      {/* El subrayado va solo en el texto: en un flex se propagaría también a la flecha. */}
      <span className="underline decoration-linea underline-offset-[0.4em] transition-colors group-hover:decoration-azul">
        {children}
      </span>
      <span aria-hidden="true" className="transition-transform duration-300 ease-plano group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}

import type { ReactNode } from 'react';

type Props = { href: string; className?: string; children: ReactNode };

/** Enlace a otro sitio: abre en una pestaña nueva y lo avisa a los lectores de pantalla. */
export function ExternalLink({ href, className, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} <span className="sr-only">(se abre en una pestaña nueva)</span>
    </a>
  );
}

import type { SectionId } from '@/content/site';
import { cx } from '@/lib/cx';

type SectionProps = {
  id: SectionId;
  tone?: 'papel' | 'tinta';
  /** Línea fina arriba que se desvanece hacia las puntas, para separarla de la anterior. */
  divider?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Sección de la página. Su título debe llevar el id `<id>-title`. */
export function Section({ id, tone = 'papel', divider, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-tone={tone}
      className={cx(
        'relative scroll-mt-(--header-h)',
        tone === 'tinta' ? 'bg-tinta text-papel' : 'bg-papel text-tinta',
        className,
      )}
    >
      {divider && (
        <span
          aria-hidden="true"
          data-divider=""
          className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-linea to-transparent"
        />
      )}
      {children}
    </section>
  );
}

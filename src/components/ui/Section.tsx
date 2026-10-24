import type { SectionId } from '@/content/site';
import { cx } from '@/lib/cx';

type SectionProps = {
  id: SectionId;
  tone?: 'papel' | 'tinta';
  className?: string;
  children: React.ReactNode;
};

/** Sección de la página. Su título debe llevar el id `<id>-title`. */
export function Section({ id, tone = 'papel', className, children }: SectionProps) {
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
      {children}
    </section>
  );
}

import { cx } from '@/lib/cx';

/** Marca de registro (como en los pliegos de imprenta): el "punto de origen" de la identidad. */
export function RegistrationMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cx('size-4 text-azul', className)}>
      <circle cx="8" cy="8" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

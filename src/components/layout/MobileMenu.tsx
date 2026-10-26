'use client';

import { useLenis } from 'lenis/react';
import { useEffect, useId, useRef, useState } from 'react';
import { type navItems as NavItems, sectionHref } from '@/content/site';

type MobileMenuProps = { items: typeof NavItems };

export function MobileMenu({ items }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const dialogId = useId();
  const lenis = useLenis();

  function close({ restoreFocus }: { restoreFocus: boolean }) {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = 'hidden';
    lenis?.stop();
    firstLinkRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={() => setOpen(true)}
        className="-mr-2 flex size-11 flex-col items-center justify-center gap-1.5 md:hidden"
      >
        <span className="sr-only">Abrir menú</span>
        <span aria-hidden="true" className="h-px w-6 bg-current" />
        <span aria-hidden="true" className="h-px w-6 bg-current" />
      </button>

      {open && (
        <div
          ref={dialogRef}
          id={dialogId}
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="menu-enter fixed inset-0 z-50 flex flex-col bg-papel text-tinta"
        >
          <div className="flex h-(--header-h) items-center justify-between border-b border-linea px-4">
            <span aria-hidden="true" className="font-mono text-xs tracking-[0.14em] uppercase">
              Menú
            </span>
            <button
              type="button"
              onClick={() => close({ restoreFocus: true })}
              className="-mr-2 flex size-11 items-center justify-center text-2xl"
            >
              <span className="sr-only">Cerrar menú</span>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Menú móvil" className="flex flex-1 flex-col justify-center px-4">
            <ol className="flex flex-col gap-2">
              {items.map((item, index) => (
                <li key={item.id} className="border-b border-linea pb-2">
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={sectionHref(item.id)}
                    onClick={() => {
                      // Lenis se detiene con el menú abierto; hay que reactivarlo antes de que maneje el ancla.
                      lenis?.start();
                      close({ restoreFocus: false });
                    }}
                    className="flex items-baseline gap-4 font-display text-5xl leading-tight font-semibold tracking-tight"
                  >
                    <span aria-hidden="true" className="font-mono text-xs font-normal text-tinta-suave">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      )}
    </>
  );
}

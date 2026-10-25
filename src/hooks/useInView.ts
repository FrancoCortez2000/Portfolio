'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';

type Options = { rootMargin?: string; once?: boolean };

/**
 * Indica si el elemento entró en pantalla. Con `once` (por defecto) no vuelve a false.
 * Sin IntersectionObserver queda en false, pero tampoco hay nada oculto: el layout
 * solo agrega la clase `js` (la que activa las entradas) si el navegador lo soporta.
 */
export function useInView<T extends Element>({
  rootMargin = '0px 0px -10% 0px',
  once = true,
}: Options = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return [ref, inView];
}

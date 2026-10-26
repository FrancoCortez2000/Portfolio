'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';

type Options<T> = {
  rootMargin?: string;
  once?: boolean;
  /** Ref propia del componente, si ya tiene una; si no, el hook crea la suya. */
  ref?: RefObject<T | null>;
};

/**
 * Indica si el elemento entró en pantalla. Con `once` (por defecto) no vuelve a false.
 * Sin IntersectionObserver queda en false, pero tampoco hay nada oculto: el layout
 * solo agrega la clase `js` (la que activa las entradas) si el navegador lo soporta.
 */
export function useInView<T extends Element>({
  rootMargin = '0px 0px -10% 0px',
  once = true,
  ref: externalRef,
}: Options<T> = {}): [RefObject<T | null>, boolean] {
  const ownRef = useRef<T>(null);
  const ref = externalRef ?? ownRef;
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
    // Avisa al script del layout que las entradas funcionan: ya no hace falta mostrar todo de una.
    document.documentElement.dataset.revealsLive = '';
    return () => observer.disconnect();
  }, [ref, rootMargin, once]);

  return [ref, inView];
}

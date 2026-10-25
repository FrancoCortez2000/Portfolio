'use client';

import { ReactLenis } from 'lenis/react';
import { type ReactNode, useSyncExternalStore } from 'react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;
// En el servidor no se sabe: se asume movimiento reducido y Lenis arranca recién en el cliente.
const assumeReducedMotion = () => true;

/**
 * Scroll suave con Lenis para toda la página, salvo con movimiento reducido.
 * Lenis va como hermano de la página (modo root) para no remontarla al activarse;
 * useLenis lo encuentra igual. Las anclas respetan el scroll-margin de cada sección.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useSyncExternalStore(subscribe, prefersReducedMotion, assumeReducedMotion);

  return (
    <>
      {!reduceMotion && <ReactLenis root options={{ autoRaf: true, anchors: true }} />}
      {children}
    </>
  );
}

/*
 * Código que se ve de fondo en el hero: extractos reales de este sitio
 * (Hero.tsx y useInView.ts). Si esos archivos cambian mucho, conviene actualizarlos.
 */
export const heroCode: string[] = [
  `import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Section } from '@/components/ui/Section';

export function Hero() {
  return (
    <Section id="inicio" className="flex min-h-svh flex-col">
      <HeroBackground />
      <div className="relative mx-auto flex w-full max-w-360">
        <RevealText
          as="h1"
          id="inicio-title"
          immediate
          className="font-display text-hero font-semibold"
          lines={['Diseño y desarrollo', 'sitios web y aplicaciones.']}
        />

        <Reveal immediate delay={500} className="mt-8 md:mt-10">
          <p className="max-w-[34rem] text-lg text-balance">
            Pensados para cada proyecto y para las personas
            que los van a usar.
          </p>
        </Reveal>

        <Reveal immediate delay={600} className="mt-10 flex gap-x-8">
          <ButtonLink href="#proyectos" variant="solid">
            Ver proyectos
          </ButtonLink>
          <ButtonLink href="#contacto" variant="text">
            Contacto
          </ButtonLink>
        </Reveal>
      </div>
    </Section>
  );
}`,
  `import { type RefObject, useEffect, useRef, useState } from 'react';

type Options<T> = {
  rootMargin?: string;
  once?: boolean;
  ref?: RefObject<T | null>;
};

// Indica si el elemento entró en pantalla.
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
    if (!el) return;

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
  }, [ref, rootMargin, once]);

  return [ref, inView];
}`,
];

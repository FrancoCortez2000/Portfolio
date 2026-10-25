import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Section } from '@/components/ui/Section';
import { site } from '@/content/site';
import { HeroBackground } from './HeroBackground';

export function Hero() {
  return (
    <Section id="inicio" className="flex min-h-svh flex-col pt-(--header-h)">
      <HeroBackground />
      <div className="relative mx-auto flex w-full max-w-360 flex-1 flex-col justify-center px-4 py-16 md:px-8 md:py-24">
        {site.available === true && (
          <Reveal immediate>
            <p className="mb-8 flex items-center gap-2 text-sm font-medium">
              <span aria-hidden="true" className="size-2 rounded-full bg-azul" />
              Disponible para proyectos
            </p>
          </Reveal>
        )}

        <RevealText
          as="h1"
          id="inicio-title"
          immediate
          className="font-display text-hero font-semibold"
          lines={['Diseño y desarrollo', 'sitios web y aplicaciones.']}
        />

        <Reveal immediate delay={500} className="mt-8 md:mt-10">
          <p className="max-w-[34rem] text-lg leading-relaxed text-balance text-tinta-suave md:text-xl">
            Pensados para cada proyecto y para las personas que los van a usar.
          </p>
        </Reveal>

        <Reveal immediate delay={600} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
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
}

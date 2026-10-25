'use client';

import { type CSSProperties, useRef } from 'react';
import { Dimension } from '@/components/drafting/Dimension';
import { GridLines } from '@/components/drafting/GridLines';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { site } from '@/content/site';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

const annotation = 'font-mono text-[0.6875rem] tracking-[0.14em] text-tinta-suave uppercase';

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  return (
    <Section id="inicio" className="flex min-h-svh flex-col overflow-hidden pt-(--header-h)">
      <GridLines draw />

      <div className="relative mx-auto flex w-full max-w-360 flex-1 flex-col px-4 pt-8 pb-6 md:px-8 md:pt-12 md:pb-8">
        <Reveal immediate className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <SectionLabel index="00">Diseño y desarrollo web</SectionLabel>
          {site.available === true && (
            <p className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-azul" />
              Disponible para proyectos
            </p>
          )}
          <span aria-hidden="true" className={`${annotation} max-[379px]:hidden`}>
            Fig. 00
          </span>
        </Reveal>

        {/* Titular con sus cotas: el ancho real arriba y, desde lg, el cuerpo al costado. */}
        <div className="my-auto grid items-start gap-x-10 py-14 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="w-fit max-w-full">
            {/* Los trazos crecen hacia afuera desde la medida; topes y texto aparecen después. */}
            <div aria-hidden="true" className="mb-4 flex h-6 items-center text-azul">
              <span className="fade-in h-3 w-px bg-current" style={delay(1000)} />
              <span className="draw-x h-px flex-1 origin-right bg-current" style={delay(550)} />
              <span className="fade-in shrink-0 px-3" style={delay(750)}>
                <Dimension targetRef={headlineRef} kind="width" />
              </span>
              <span className="draw-x h-px flex-1 origin-left bg-current" style={delay(550)} />
              <span className="fade-in h-3 w-px bg-current" style={delay(1000)} />
            </div>
            <RevealText
              as="h1"
              id="inicio-title"
              ref={headlineRef}
              immediate
              className="font-display text-hero font-semibold"
              lines={[
                'Sitios y apps',
                <>
                  hechos <em className="font-serif font-normal text-azul italic">a medida.</em>
                </>,
              ]}
            />
          </div>

          <div aria-hidden="true" className="hidden items-center gap-3 pt-10 text-azul lg:flex">
            <span className="draw-y relative block h-[1em] w-px bg-current text-hero" style={delay(700)}>
              <span className="absolute top-0 -left-1.5 h-px w-3 bg-current" />
              <span className="absolute bottom-0 -left-1.5 h-px w-3 bg-current" />
            </span>
            <span className="fade-in" style={delay(1000)}>
              <Dimension targetRef={headlineRef} kind="font-size" label="H1" />
            </span>
          </div>
        </div>

        <div aria-hidden="true" className="draw-x h-px origin-left bg-linea" style={delay(400)} />
        <div className="grid gap-8 pt-6 md:grid-cols-12 md:items-end md:gap-x-6">
          <Reveal immediate delay={750} className="md:col-span-6 lg:col-span-5">
            <p className="max-w-[34rem] text-lg leading-relaxed text-pretty md:text-xl">
              Diseño y desarrollo sitios web y aplicaciones pensados para cada proyecto, desde la primera
              idea hasta que están en línea.
            </p>
          </Reveal>
          <Reveal
            immediate
            delay={850}
            className="flex flex-wrap items-center gap-x-8 gap-y-2 md:col-span-6 md:col-start-7 md:justify-end lg:col-span-5 lg:col-start-8"
          >
            <ButtonLink href="#proyectos" variant="solid">
              Ver proyectos
            </ButtonLink>
            <ButtonLink href="#contacto" variant="text">
              Contacto
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal immediate delay={1000} className="mt-6">
          <span aria-hidden="true" className={annotation}>
            Scroll ↓
          </span>
        </Reveal>
      </div>
    </Section>
  );
}

import { Reveal } from '@/components/motion/Reveal';
import { ExternalLink } from '@/components/ui/ExternalLink';
import type { Project } from '@/content/types';
import { BrowserFrame } from './BrowserFrame';
import { PhoneFrame } from './PhoneFrame';

type Props = {
  project: Project;
  /** Rubro ya formateado (con o sin "· proyecto demostrativo", según la sección). */
  label: string;
  delay?: number;
};

const domainOf = (url: string) => new URL(url).host;

/**
 * Un proyecto destacado en tarjeta: captura arriba y, abajo, rubro, nombre, descripción
 * y enlace. Con mouse, al pasar por la tarjeta la captura se recorre (ver .project-card).
 */
export function ProjectCard({ project, label, delay }: Props) {
  const { name, images, url } = project;

  return (
    <Reveal
      as="article"
      delay={delay}
      className="project-card flex h-full flex-col rounded-2xl border border-linea p-3 transition-colors duration-300 ease-plano hover:border-tinta/40"
    >
      {images &&
        (project.device === 'phone' ? (
          // App de celular: el teléfono asoma en un recuadro del mismo alto que el navegador.
          <div className="aspect-16/10 overflow-hidden rounded-xl border border-linea bg-papel px-[30%] pt-6">
            <PhoneFrame image={images.mobile} alt={`Captura móvil de ${name}`} sizes="(min-width: 1024px) 12vw, 40vw" />
          </div>
        ) : (
          <BrowserFrame
            image={images.desktop}
            alt={`Captura de escritorio de ${name}`}
            domain={url ? domainOf(url) : name}
            sizes="(min-width: 1600px) 500px, (min-width: 1024px) 31vw, 100vw"
          />
        ))}

      <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
        <p className="font-mono text-xs tracking-[0.14em] text-azul uppercase">{label}</p>
        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{name}</h3>
        <p className="mt-3 leading-relaxed text-tinta-suave">{project.summary}</p>

        {url && (
          <ExternalLink
            href={url}
            className="group mt-auto inline-flex items-center gap-2 self-start pt-8 font-medium transition-colors duration-300 ease-plano hover:text-azul"
          >
            <span className="underline decoration-linea underline-offset-[0.4em] transition-colors group-hover:decoration-azul">
              Ver sitio
            </span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-plano group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </ExternalLink>
        )}
      </div>
    </Reveal>
  );
}

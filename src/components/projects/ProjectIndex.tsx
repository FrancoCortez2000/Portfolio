import Image from 'next/image';
import { ExternalLink } from '@/components/ui/ExternalLink';
import type { Project } from '@/content/types';
import { formatSector } from '@/lib/projects';

type Props = { projects: Project[] };

/**
 * Proyectos que no son destacados: una fila por proyecto. En escritorio, al pasar
 * el mouse por una fila aparece una miniatura de la captura (ver .index-preview).
 */
export function ProjectIndex({ projects }: Props) {
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="otros-proyectos" className="mt-32">
      <h3 id="otros-proyectos" className="font-display text-2xl font-semibold tracking-tight">
        Otros proyectos
      </h3>
      <ul className="mt-8 divide-y divide-linea border-y border-linea">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="index-row relative grid gap-1 py-5 md:grid-cols-12 md:items-center md:gap-6"
          >
            <span className="font-display text-xl font-semibold md:col-span-4">{project.name}</span>
            <span className="text-sm text-tinta-suave md:col-span-3">{formatSector(project)}</span>
            <span className="font-mono text-xs text-tinta-suave md:col-span-3">{project.stack.join(' · ')}</span>
            <span className="font-mono text-xs text-tinta-suave md:col-span-1">{project.year}</span>
            {project.url && (
              <ExternalLink
                href={project.url}
                className="text-sm font-medium hover:text-azul md:col-span-1 md:justify-self-end"
              >
                Ver sitio <span aria-hidden="true">↗</span>
              </ExternalLink>
            )}
            {project.images && (
              <Image
                src={project.images.desktop}
                alt=""
                sizes="240px"
                className="index-preview pointer-events-none absolute top-1/2 right-24 z-10 aspect-16/10 w-60 -translate-y-1/2 rounded-lg border border-linea object-cover object-top"
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

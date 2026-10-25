import { Reveal } from '@/components/motion/Reveal';
import { ExternalLink } from '@/components/ui/ExternalLink';
import type { Project } from '@/content/types';
import { cx } from '@/lib/cx';
import { formatSector } from '@/lib/projects';
import { BrowserFrame } from './BrowserFrame';
import { PhoneFrame } from './PhoneFrame';

type Props = { project: Project; reverse: boolean };

const domainOf = (url: string) => new URL(url).host;

/** Un proyecto destacado: captura grande en su marco y, al costado, la ficha. */
export function ProjectPlate({ project, reverse }: Props) {
  const { name, images, url } = project;
  const desktopAlt = `Captura de escritorio de ${name}`;
  const mobileAlt = `Captura móvil de ${name}`;

  const sheet: Array<[string, string]> = [
    ['Rubro', formatSector(project)],
    ['Rol', project.role],
    ['Año', project.year],
    ['Stack', project.stack.join(' · ')],
  ];

  return (
    <Reveal as="article" className="project-plate grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-10">
      {images && (
        <div className={cx('lg:col-span-8 lg:row-start-1', reverse ? 'lg:col-start-5' : 'lg:col-start-1')}>
          {project.device === 'phone' ? (
            <PhoneFrame
              image={images.mobile}
              alt={mobileAlt}
              sizes="(min-width: 1024px) 320px, 60vw"
              className="mx-auto w-3/5 max-w-80"
            />
          ) : (
            <div className="relative mb-10 sm:mb-14">
              <BrowserFrame
                image={images.desktop}
                alt={desktopAlt}
                domain={url ? domainOf(url) : name}
                sizes="(min-width: 1440px) 900px, (min-width: 1024px) 62vw, 100vw"
              />
              <PhoneFrame
                image={images.mobile}
                alt={mobileAlt}
                sizes="(min-width: 1024px) 200px, 28vw"
                // El teléfono va en la esquina exterior, lejos de la ficha.
                className={cx(
                  'absolute -bottom-10 w-[24%] max-w-52 sm:-bottom-14',
                  reverse ? '-right-2 md:-right-6' : '-left-2 md:-left-6',
                )}
              />
            </div>
          )}
        </div>
      )}

      <div className={cx('lg:col-span-4 lg:row-start-1', reverse ? 'lg:col-start-1' : 'lg:col-start-9')}>
        <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{name}</h3>
        <p className="mt-4 max-w-prose text-tinta-suave">{project.summary}</p>

        <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-linea pt-6 text-sm">
          {sheet.map(([term, value]) => (
            <div key={term} className="contents">
              <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-tinta-suave uppercase">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {url && (
          <ExternalLink
            href={url}
            className="group mt-8 inline-flex items-center gap-2 font-medium transition-colors duration-300 ease-plano hover:text-azul"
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

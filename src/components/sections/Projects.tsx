import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectIndex } from '@/components/projects/ProjectIndex';
import { Section } from '@/components/ui/Section';
import { projects } from '@/content/projects';
import type { Project } from '@/content/types';
import { formatSector, getFeaturedProjects, getIndexProjects } from '@/lib/projects';

export function Projects({ data = projects }: { data?: Project[] } = {}) {
  // Si todos son demostrativos se dice una vez, debajo del título, y no en cada tarjeta.
  const allDemo = data.length > 0 && data.every((p) => p.isDemo);

  return (
    <Section id="proyectos" divider className="py-20 md:py-24">
      <div className="mx-auto max-w-400 px-4 md:px-8 xl:px-12">
        <div className="text-center">
          <RevealText
            as="h2"
            id="proyectos-title"
            className="font-display text-section font-semibold"
            lines={['Proyectos']}
          />
          <Reveal delay={100}>
            <p className="mx-auto mt-6 max-w-[52ch] text-lg text-balance text-tinta-suave">
              {allDemo ? 'Proyectos demostrativos que diseñé y desarrollé.' : 'Proyectos que diseñé y desarrollé.'}
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-3">
          {getFeaturedProjects(data).map((project, i) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                label={allDemo ? project.sector : formatSector(project)}
                delay={i * 100}
              />
            </li>
          ))}
        </ul>
        <ProjectIndex projects={getIndexProjects(data)} />
      </div>
    </Section>
  );
}

import { RevealText } from '@/components/motion/RevealText';
import { ProjectIndex } from '@/components/projects/ProjectIndex';
import { ProjectPlate } from '@/components/projects/ProjectPlate';
import { Section } from '@/components/ui/Section';
import { projects } from '@/content/projects';
import type { Project } from '@/content/types';
import { getFeaturedProjects, getIndexProjects } from '@/lib/projects';

export function Projects({ data = projects }: { data?: Project[] } = {}) {
  return (
    <Section id="proyectos" className="py-24 md:py-32">
      <div className="mx-auto max-w-360 px-4 md:px-8">
        <RevealText
          as="h2"
          id="proyectos-title"
          className="font-display text-section font-semibold"
          lines={['Proyectos']}
        />
        <div className="mt-16 grid gap-28 md:mt-24 lg:gap-40">
          {getFeaturedProjects(data).map((project, i) => (
            <ProjectPlate key={project.slug} project={project} reverse={i % 2 === 1} />
          ))}
        </div>
        <ProjectIndex projects={getIndexProjects(data)} />
      </div>
    </Section>
  );
}

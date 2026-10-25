import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Services } from '@/components/sections/Services';
import { Section } from '@/components/ui/Section';
import type { SectionId } from '@/content/site';

// Secciones provisorias: cada tarea del plan reemplaza una por su versión real.
const shells: Array<{ id: SectionId; title: string }> = [
  { id: 'contacto', title: 'Contacto' },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Services />
      <About />
      {shells.map((shell) => (
        <Section
          key={shell.id}
          id={shell.id}
          tone={shell.id === 'contacto' ? 'tinta' : 'papel'}
          className="min-h-svh px-4 py-24 md:px-8"
        >
          <h2 id={`${shell.id}-title`} className="font-display text-section font-semibold">
            {shell.title}
          </h2>
        </Section>
      ))}
    </>
  );
}

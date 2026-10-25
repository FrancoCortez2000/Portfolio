import Image from 'next/image';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { Section } from '@/components/ui/Section';
import { about } from '@/content/about';
import { site } from '@/content/site';

type Props = { data?: typeof about; name?: string };

export function About({ data = about, name = site.name }: Props = {}) {
  const { bio, photo, skills } = data;

  return (
    <Section id="sobre-mi" className="py-24 md:py-32">
      <div className="mx-auto max-w-360 px-4 md:px-8">
        <RevealText
          as="h2"
          id="sobre-mi-title"
          className="font-display text-section font-semibold"
          lines={['Sobre mí']}
        />

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-x-10">
          {photo && (
            // Duotono: la foto en escala de grises se multiplica sobre el papel.
            <Reveal className="bg-papel lg:col-span-4">
              <Image
                src={photo}
                alt={`Foto de ${name}`}
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="h-auto w-full contrast-110 grayscale mix-blend-multiply"
              />
            </Reveal>
          )}
          <Reveal className="space-y-5 text-lg leading-relaxed md:text-xl lg:col-span-8">
            {bio.map((paragraph) => (
              <p key={paragraph} className="max-w-[60ch]">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 md:gap-8">
          {skills.map((group) => {
            const id = `habilidades-${group.name.toLowerCase().replaceAll(' ', '-')}`;
            return (
              // En dos columnas, un grupo que queda solo en la última fila toma todo el ancho.
              <div key={group.name} className="border-t border-linea pt-5 last:odd:col-span-2 md:last:odd:col-span-1">
                <h3 id={id} className="font-semibold">
                  {group.name}
                </h3>
                <ul aria-labelledby={id} className="mt-3 space-y-1.5 font-mono text-sm text-tinta-suave">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

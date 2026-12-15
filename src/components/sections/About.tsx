import Image from 'next/image';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { Section } from '@/components/ui/Section';
import { about } from '@/content/about';
import { site } from '@/content/site';

type Props = { data?: typeof about; name?: string };

/**
 * Título y presentación centrados; abajo, a todo el ancho, el resto de la bio
 * a la izquierda y las habilidades en una tarjeta a la derecha.
 */
export function About({ data = about, name = site.name }: Props = {}) {
  const { bio, photo, skills } = data;
  const [lead, ...rest] = bio;

  return (
    <Section id="sobre-mi" divider className="py-20 md:py-24">
      <div className="mx-auto max-w-400 px-4 md:px-8 xl:px-12">
        <div className="text-center">
          <RevealText
            as="h2"
            id="sobre-mi-title"
            className="font-display text-section font-semibold"
            lines={['Sobre mí']}
          />
          {lead && (
            <Reveal delay={100}>
              <p className="mx-auto mt-8 max-w-[44ch] font-display text-2xl leading-snug text-balance md:text-3xl">
                {lead}
              </p>
            </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-2 lg:items-start lg:gap-16">
          <Reveal className="space-y-5 leading-relaxed">
            {photo && (
              // Duotono: la foto en escala de grises se multiplica sobre el papel.
              <div className="mb-8 bg-papel">
                <Image
                  src={photo}
                  alt={`Foto de ${name}`}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="h-auto w-full contrast-110 grayscale mix-blend-multiply"
                />
              </div>
            )}
            {rest.map((paragraph) => (
              <p key={paragraph} className="text-tinta-suave md:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal
            delay={100}
            className="grid grid-cols-2 gap-x-4 gap-y-8 rounded-2xl border border-linea p-5 sm:grid-cols-3 sm:gap-x-6 md:p-8"
          >
            {skills.map((group) => {
              const id = `habilidades-${group.name.toLowerCase().replaceAll(' ', '-')}`;
              return (
                // En dos columnas, un grupo que queda solo en la última fila toma todo el ancho.
                <div key={group.name} className="last:odd:col-span-2 sm:last:odd:col-span-1">
                  {/* Corta entre palabras ("Desarrollo / Frontend"), sin guiones. */}
                  <h3 id={id} className="font-semibold hyphens-manual">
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
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Section } from '@/components/ui/Section';
import { certifications, languages as selfTaught } from '@/content/education';
import type { Certification } from '@/content/types';

type Props = { data?: Certification[]; languages?: string[] };

// Meses fijos, sin Intl: el texto no depende del idioma instalado en el servidor.
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const monthYear = (iso: string) => {
  const [year, month] = iso.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

const card = 'flex h-full flex-col rounded-2xl border border-linea p-6 md:p-8';
const tag = 'font-mono text-xs tracking-[0.14em] uppercase';

/**
 * Formación: los lenguajes aprendidos como autodidacta van primero y en grande;
 * las certificaciones quedan al costado, compactas, como respaldo.
 */
export function Education({ data = certifications, languages = selfTaught }: Props = {}) {
  if (data.length === 0 && languages.length === 0) return null;
  // Con las dos tarjetas, los lenguajes ocupan dos tercios del ancho; con una sola, todo.
  const both = data.length > 0 && languages.length > 0;

  return (
    <Section id="formacion" divider className="py-20 md:py-24">
      <div className="mx-auto max-w-400 px-4 md:px-8 xl:px-12">
        <div className="text-center">
          <RevealText
            as="h2"
            id="formacion-title"
            className="font-display text-section font-semibold"
            lines={['Formación']}
          />
          <Reveal delay={100}>
            <p className="mx-auto mt-6 max-w-[52ch] text-lg text-balance text-tinta-suave">
              Cómo me formé como desarrollador.
            </p>
          </Reveal>
        </div>

        <ul className={`mt-12 grid gap-6 md:mt-16 ${both ? 'lg:grid-cols-3' : ''}`}>
          {languages.length > 0 && (
            <li className={both ? 'lg:col-span-2' : undefined}>
              <Reveal as="article" className={card}>
                <div className={`flex items-center justify-between gap-4 ${tag}`}>
                  {/* Entera, sin guion: si falta lugar, baja de línea el texto de la derecha. */}
                  <h3 className="shrink-0 text-azul hyphens-manual">Autodidacta</h3>
                  <p className="text-right text-tinta-suave">Cursos online y proyectos propios</p>
                </div>
                <ul className="mt-10 grid grid-cols-2 gap-x-6 lg:mt-auto lg:pt-12">
                  {languages.map((language) => (
                    <li
                      key={language}
                      className="border-t border-linea py-3 font-display text-2xl font-semibold tracking-tight sm:text-4xl md:py-4 xl:text-5xl"
                    >
                      {language}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          )}

          {data.length > 0 && (
            <li>
              <Reveal as="article" delay={languages.length > 0 ? 100 : 0} className={card}>
                <h3 className={`${tag} text-azul`}>Certificaciones</h3>
                <ul className="mt-6">
                  {data.map((cert) => (
                    <li key={cert.url + cert.title} className="border-t border-linea py-4 last:pb-0">
                      <h4 className="leading-snug font-semibold text-balance">{cert.title}</h4>
                      <p className={`mt-2 text-tinta-suave ${tag}`}>
                        {`${cert.platform} · ${cert.hours} horas · ${monthYear(cert.date)}`}
                      </p>
                      <ExternalLink
                        href={cert.url}
                        className="group mt-3 inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300 ease-plano hover:text-azul"
                      >
                        <span className="underline decoration-linea underline-offset-[0.4em] transition-colors group-hover:decoration-azul">
                          Ver certificado
                        </span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 ease-plano group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          )}
        </ul>
      </div>
    </Section>
  );
}

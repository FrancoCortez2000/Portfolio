import { CopyButton } from '@/components/contact/CopyButton';
import { GitHubIcon, LinkedInIcon, MailIcon, PinIcon, WhatsAppIcon } from '@/components/contact/icons';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Section } from '@/components/ui/Section';
import { site } from '@/content/site';

export function Contact({ data = site }: { data?: typeof site } = {}) {
  const { email, location, whatsapp, linkedin, github, available } = data;
  const channels = [
    github && { label: 'GitHub', href: github, Icon: GitHubIcon },
    linkedin && { label: 'LinkedIn', href: linkedin, Icon: LinkedInIcon },
    whatsapp && { label: 'WhatsApp', href: `https://wa.me/${whatsapp}`, Icon: WhatsAppIcon },
  ].filter((channel) => !!channel);

  return (
    <Section id="contacto" divider className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8 xl:px-12">
        <div className="text-center">
          <RevealText
            as="h2"
            id="contacto-title"
            className="font-display text-section font-semibold"
            lines={['Hablemos']}
          />
          <Reveal delay={100}>
            <p className="mx-auto mt-6 max-w-[52ch] text-lg text-balance text-tinta-suave">
              Si tenés una búsqueda abierta o un proyecto en mente, escribime y lo charlamos.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold tracking-tight">Escribime</h3>
            <p className="mt-4 max-w-[46ch] text-tinta-suave">
              Contame qué necesitás y, si tenés, alguna referencia que te guste. Podés escribirme por email o por
              cualquiera de mis redes.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-4 rounded-2xl border border-linea p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-azul/10 text-azul">
                  <MailIcon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-tinta-suave">Email</p>
                  {/* Si no entra en una línea, corta después de la @ y no en medio del dominio. */}
                  <a
                    href={`mailto:${email}`}
                    className="font-medium [overflow-wrap:anywhere] transition-colors hover:text-azul"
                  >
                    {email.split('@')[0]}@<wbr />
                    {email.split('@').slice(1).join('@')}
                  </a>
                </div>
                <CopyButton
                  value={email}
                  className="shrink-0 rounded-full px-3 py-2 text-sm font-medium text-tinta-suave transition-colors hover:text-azul"
                />
              </li>
              {location && (
                <li className="flex items-center gap-4 rounded-2xl border border-linea p-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-azul/10 text-azul">
                    <PinIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm text-tinta-suave">Ubicación</p>
                    <p className="font-medium">{location}</p>
                  </div>
                </li>
              )}
            </ul>

            {channels.length > 0 && (
              <div className="mt-10">
                <p id="contacto-redes" className="text-sm text-tinta-suave">
                  Redes
                </p>
                <ul aria-labelledby="contacto-redes" className="mt-3 flex gap-3">
                  {channels.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <ExternalLink
                        href={href}
                        className="grid size-12 place-items-center rounded-full border border-linea transition-colors hover:border-azul hover:text-azul"
                      >
                        <Icon className="size-5" />
                        <span className="sr-only">{label}</span>
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <Reveal delay={100}>
            {/* En tinta, como el pie; el foco va en azul claro, igual que allí. */}
            <div className="relative isolate overflow-hidden rounded-3xl bg-tinta p-8 text-papel md:p-12 [&_:focus-visible]:outline-azul-claro">
              {/* Un resplandor azul apenas visible: el acento del sitio, sin teñir todo el cartel. */}
              <span aria-hidden="true" className="absolute -top-32 -right-28 -z-10 size-80 rounded-full bg-azul/25 blur-3xl" />

              {available === true && (
                <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-papel/15 px-3.5 py-1.5 text-sm font-medium">
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inline-flex size-full rounded-full bg-azul-claro opacity-75 motion-safe:animate-ping" />
                    <span className="relative size-2 rounded-full bg-azul-claro" />
                  </span>
                  Disponible para nuevos proyectos
                </p>
              )}
              <h3 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
                ¿Buscás un desarrollador para tu equipo?
              </h3>
              <p className="mt-5 max-w-[40ch] text-lg text-papel/75">
                Escribime y coordinamos una charla.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={`mailto:${email}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-papel px-7 py-4 font-medium text-tinta transition-colors duration-300 ease-plano hover:bg-azul hover:text-papel"
                >
                  Enviame un email
                  <span aria-hidden="true" className="transition-transform duration-300 ease-plano group-hover:translate-x-1">
                    →
                  </span>
                </a>
                {whatsapp && (
                  <ExternalLink
                    href={`https://wa.me/${whatsapp}`}
                    className="inline-flex items-center gap-2 font-medium underline decoration-papel/30 underline-offset-[0.4em] transition-colors hover:text-azul-claro hover:decoration-azul-claro"
                  >
                    <WhatsAppIcon className="size-5" />
                    Escribime por WhatsApp
                  </ExternalLink>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

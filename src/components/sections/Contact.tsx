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
    <Section id="contacto" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="text-center">
          <RevealText
            as="h2"
            id="contacto-title"
            className="font-display text-section font-semibold"
            lines={['Hablemos']}
          />
          <Reveal delay={100}>
            <p className="mx-auto mt-6 max-w-[52ch] text-lg text-balance text-tinta-suave">
              Si tenés en mente un sitio web o una aplicación, contame la idea y vemos juntos cómo llevarla adelante.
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
              <li className="flex items-center gap-4 border border-linea p-4">
                <span className="grid size-12 shrink-0 place-items-center bg-azul/10 text-azul">
                  <MailIcon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-tinta-suave">Email</p>
                  <a href={`mailto:${email}`} className="font-medium break-all transition-colors hover:text-azul">
                    {email}
                  </a>
                </div>
                <CopyButton
                  value={email}
                  className="shrink-0 px-2 py-2 text-sm font-medium text-tinta-suave transition-colors hover:text-azul"
                />
              </li>
              {location && (
                <li className="flex items-center gap-4 border border-linea p-4">
                  <span className="grid size-12 shrink-0 place-items-center bg-azul/10 text-azul">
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
                        className="grid size-12 place-items-center border border-linea transition-colors hover:border-azul hover:text-azul"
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
            {/* Sobre el azul, el foco va en papel: el contorno azul no se vería. */}
            <div className="bg-azul p-8 text-papel md:p-12 [&_:focus-visible]:outline-papel">
              <h3 className="font-display text-3xl font-semibold tracking-tight text-balance">
                ¿Arrancamos tu proyecto?
              </h3>
              <p className="mt-4 max-w-[40ch]">
                Mandame un email con la idea, aunque todavía no esté del todo definida, y lo charlamos.
              </p>
              <a
                href={`mailto:${email}`}
                className="group mt-8 inline-flex items-center gap-3 bg-papel px-7 py-4 font-medium text-azul transition-colors duration-300 ease-plano hover:bg-tinta hover:text-papel"
              >
                Enviame un email
                <span aria-hidden="true" className="transition-transform duration-300 ease-plano group-hover:translate-x-1">
                  →
                </span>
              </a>
              {available === true && (
                <p className="mt-8 flex items-center gap-2 text-sm font-medium">
                  <span aria-hidden="true" className="size-2 rounded-full bg-papel" />
                  Disponible para nuevos proyectos
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

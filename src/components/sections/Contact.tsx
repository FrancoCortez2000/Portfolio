import { ContactForm } from '@/components/contact/ContactForm';
import { CopyButton } from '@/components/contact/CopyButton';
import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Section } from '@/components/ui/Section';
import { site } from '@/content/site';

export function Contact({ data = site }: { data?: typeof site } = {}) {
  const { email, whatsapp, linkedin, github } = data;
  const channels = [
    whatsapp && { label: 'WhatsApp', href: `https://wa.me/${whatsapp}` },
    linkedin && { label: 'LinkedIn', href: linkedin },
    github && { label: 'GitHub', href: github },
  ].filter((channel) => !!channel);

  return (
    // Sobre fondo tinta el foco usa el azul claro (el azul no llega a 3:1).
    <Section id="contacto" tone="tinta" className="py-24 md:py-32 [&_:focus-visible]:outline-azul-claro">
      <div className="mx-auto max-w-360 px-4 md:px-8">
        <RevealText
          as="h2"
          id="contacto-title"
          className="font-display text-section font-semibold"
          lines={[
            '¿Tenés un proyecto?',
            <em key="hablemos" className="font-serif font-normal">
              Hablemos.
            </em>,
          ]}
        />

        <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-5">
            <a
              href={`mailto:${email}`}
              className="inline-block font-display text-2xl font-semibold tracking-tight break-all underline decoration-papel/30 underline-offset-[0.2em] transition-colors hover:text-azul-claro hover:decoration-azul-claro md:text-4xl"
            >
              {email}
            </a>
            <div className="mt-5">
              <CopyButton value={email} />
            </div>

            {channels.length > 0 && (
              <ul className="mt-12 space-y-3 border-t border-papel/15 pt-6">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <ExternalLink
                      href={channel.href}
                      className="font-medium underline decoration-papel/30 underline-offset-[0.4em] transition-colors hover:text-azul-claro hover:decoration-azul-claro"
                    >
                      {channel.label}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
            <ContactForm fallbackEmail={email} />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

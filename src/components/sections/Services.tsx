import { Reveal } from '@/components/motion/Reveal';
import { RevealText } from '@/components/motion/RevealText';
import { Section } from '@/components/ui/Section';
import { type ProcessStep, processSteps, type Service, services } from '@/content/services';

type Props = { items?: Service[]; steps?: ProcessStep[] };

export function Services({ items = services, steps = processSteps }: Props = {}) {
  return (
    <Section id="servicios" className="py-24 md:py-32">
      <div className="mx-auto max-w-360 px-4 md:px-8">
        <RevealText
          as="h2"
          id="servicios-title"
          className="font-display text-section font-semibold"
          lines={['Servicios']}
        />

        <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {items.map((service, i) => (
            <Reveal as="li" key={service.title} delay={i * 80} className="border-t border-tinta pt-6">
              <h3 className="font-display text-2xl font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-3 max-w-[32ch] text-tinta-suave">{service.description}</p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-24 md:mt-32">
          <h3 id="como-trabajo" className="font-display text-2xl font-semibold tracking-tight">
            Cómo trabajo
          </h3>
          {/* Los números son visuales: la lista ordenada ya comunica el orden. */}
          <ol aria-labelledby="como-trabajo" className="mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-5 md:flex-col md:gap-4">
                <span aria-hidden="true" className="font-mono text-sm text-azul">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="md:border-t md:border-linea md:pt-4">
                  <h4 className="font-semibold">{step.title}</h4>
                  <p className="mt-1 text-sm text-tinta-suave">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

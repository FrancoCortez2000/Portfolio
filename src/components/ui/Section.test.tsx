import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Section } from './Section';

describe('Section', () => {
  it('draws a decorative divider on top when asked', () => {
    const { container } = render(
      <Section id="proyectos" divider>
        <h2 id="proyectos-title">Proyectos</h2>
      </Section>,
    );

    const divider = container.querySelector('[data-divider]');
    expect(divider).toBeInTheDocument();
    expect(divider).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no divider by default', () => {
    const { container } = render(
      <Section id="inicio">
        <h1 id="inicio-title">Inicio</h1>
      </Section>,
    );

    expect(container.querySelector('[data-divider]')).not.toBeInTheDocument();
  });
});

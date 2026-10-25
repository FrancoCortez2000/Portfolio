import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { triggerIntersection } from '@/test/observers';
import { RevealText } from './RevealText';

describe('RevealText', () => {
  it('expone las líneas como un único título accesible', () => {
    render(<RevealText as="h1" lines={['Sitios y apps', 'hechos a medida.']} />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Sitios y apps hechos a medida.' }),
    ).toBeInTheDocument();
  });

  it('escalona cada línea con su índice', () => {
    const { container } = render(<RevealText as="h2" lines={['Uno', 'Dos']} />);
    const lines = container.querySelectorAll<HTMLElement>('.reveal-line');

    expect(lines[1].style.getPropertyValue('--i')).toBe('1');
  });

  it('se marca visible al entrar en pantalla', () => {
    render(<RevealText as="h2" lines={['Proyectos']} />);
    const heading = screen.getByRole('heading', { level: 2 });

    triggerIntersection(heading, true);

    expect(heading).toHaveAttribute('data-visible', 'true');
  });
});

describe('RevealText immediate', () => {
  it('ya está visible desde el primer render, sin esperar a entrar en pantalla', () => {
    render(<RevealText as="h1" immediate lines={['Sitios y apps']} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveAttribute('data-visible', 'true');
  });
});

describe('RevealText ref', () => {
  it('entrega el título a una ref externa y sigue revelándose', () => {
    const ref = createRef<HTMLHeadingElement>();
    render(<RevealText as="h1" ref={ref} lines={['Sitios y apps']} />);
    const heading = screen.getByRole('heading', { level: 1 });

    expect(ref.current).toBe(heading);

    triggerIntersection(heading, true);
    expect(heading).toHaveAttribute('data-visible', 'true');
  });
});

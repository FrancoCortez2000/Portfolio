import { render, screen } from '@testing-library/react';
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

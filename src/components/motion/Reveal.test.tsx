import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { triggerIntersection } from '@/test/observers';
import { Reveal } from './Reveal';

describe('Reveal', () => {
  it('se marca visible la primera vez que entra y no vuelve atrás', () => {
    render(<Reveal>Contenido</Reveal>);
    const el = screen.getByText('Contenido');

    expect(el).not.toHaveAttribute('data-visible');

    triggerIntersection(el, true);
    expect(el).toHaveAttribute('data-visible', 'true');

    triggerIntersection(el, false);
    expect(el).toHaveAttribute('data-visible', 'true');
  });

  it('pasa el retraso en milisegundos a la variable --delay', () => {
    render(<Reveal delay={200}>Con retraso</Reveal>);

    expect(screen.getByText('Con retraso').style.getPropertyValue('--delay')).toBe('200ms');
  });
});

describe('Reveal immediate', () => {
  it('ya está visible desde el primer render, sin esperar a entrar en pantalla', () => {
    render(<Reveal immediate>Arriba de todo</Reveal>);

    expect(screen.getByText('Arriba de todo')).toHaveAttribute('data-visible', 'true');
  });
});

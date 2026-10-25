import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Services } from './Services';

const items = [
  { title: 'Sitios web', description: 'Sitios a medida.' },
  { title: 'Aplicaciones', description: 'Apps web.' },
  { title: 'Mantenimiento', description: 'Cambios y mejoras.' },
];

const steps = [
  { title: 'Charla inicial', description: 'Nos conocemos.' },
  { title: 'Diseño', description: 'Propuesta visual.' },
  { title: 'Desarrollo', description: 'Construcción.' },
  { title: 'Lanzamiento', description: 'Publicación.' },
];

describe('Services', () => {
  it('renders services as level-3 headings', () => {
    render(<Services items={items} steps={steps} />);

    for (const service of items) {
      expect(screen.getByRole('heading', { level: 3, name: service.title })).toBeInTheDocument();
    }
  });

  it('renders process steps as an ordered list in order', () => {
    render(<Services items={items} steps={steps} />);
    const list = screen.getByRole('list', { name: 'Cómo trabajo' });

    expect(list.tagName).toBe('OL');
    expect(within(list).getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Charla inicial',
      'Diseño',
      'Desarrollo',
      'Lanzamiento',
    ]);
  });

  it('shows each step with its description', () => {
    render(<Services items={items} steps={steps} />);
    const [first] = within(screen.getByRole('list', { name: 'Cómo trabajo' })).getAllByRole('listitem');

    expect(first).toHaveTextContent('Nos conocemos.');
  });
});

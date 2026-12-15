import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { projectFixture } from '@/components/projects/fixtures';
import type { Project } from '@/content/types';
import { Projects } from './Projects';

const demo = (slug: string, name: string, sector: string): Project => ({
  ...projectFixture,
  slug,
  name,
  sector,
  isDemo: true,
});

describe('Projects', () => {
  it('titles the section and puts one card per featured project', () => {
    render(<Projects data={[demo('a', 'Uno', 'Industria'), demo('b', 'Dos', 'Gastronomía')]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Proyectos' })).toHaveAttribute('id', 'proyectos-title');
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('says once that they are demos when all of them are', () => {
    render(<Projects data={[demo('a', 'Uno', 'Industria'), demo('b', 'Dos', 'Gastronomía')]} />);
    const [first] = screen.getAllByRole('article');

    expect(screen.getByText('Proyectos demostrativos que diseñé y desarrollé.')).toBeInTheDocument();
    expect(within(first).getByText('Industria')).toBeInTheDocument();
    expect(screen.queryByText(/· proyecto demostrativo/)).not.toBeInTheDocument();
  });

  it('marks each demo on its card when demos and real projects are mixed', () => {
    render(<Projects data={[demo('a', 'Uno', 'Industria'), { ...projectFixture, slug: 'b', name: 'Dos' }]} />);
    const [first, second] = screen.getAllByRole('article');

    expect(screen.getByText('Proyectos que diseñé y desarrollé.')).toBeInTheDocument();
    expect(within(first).getByText('Industria · proyecto demostrativo')).toBeInTheDocument();
    expect(within(second).getByText('Industria')).toBeInTheDocument();
  });
});

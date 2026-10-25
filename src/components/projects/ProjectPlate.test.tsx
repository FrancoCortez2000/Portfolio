import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { projectFixture as project } from './fixtures';
import { ProjectPlate } from './ProjectPlate';

describe('ProjectPlate', () => {
  it('titles the plate with the project name', () => {
    render(<ProjectPlate project={project} reverse={false} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Plásticos Florida' })).toBeInTheDocument();
  });

  it('shows the technical sheet', () => {
    render(<ProjectPlate project={project} reverse={false} />);
    const terms = screen.getAllByRole('term').map((dt) => dt.textContent);
    const definitions = screen.getAllByRole('definition').map((dd) => dd.textContent);

    expect(terms).toEqual(['Rubro', 'Rol', 'Año', 'Stack']);
    expect(definitions).toEqual(['Industria', 'Diseño y desarrollo', '2025', 'Next.js · Tailwind CSS · Vercel']);
  });

  it('marks demo projects in the sector', () => {
    render(<ProjectPlate project={{ ...project, sector: 'Gastronomía', isDemo: true }} reverse={false} />);

    expect(screen.getByText('Gastronomía · proyecto demostrativo')).toBeInTheDocument();
  });

  it('links to the live site', () => {
    render(<ProjectPlate project={project} reverse={false} />);

    expect(screen.getByRole('link', { name: /Ver sitio/ })).toHaveAttribute(
      'href',
      'https://plasticos-florida.vercel.app/',
    );
  });

  it('omits the link when there is no url', () => {
    render(<ProjectPlate project={{ ...project, url: undefined }} reverse={false} />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('uses descriptive alt texts', () => {
    render(<ProjectPlate project={project} reverse={false} />);

    expect(screen.getByAltText('Captura de escritorio de Plásticos Florida')).toBeInTheDocument();
    expect(screen.getByAltText('Captura móvil de Plásticos Florida')).toBeInTheDocument();
  });

  it('uses only the phone frame for device="phone"', () => {
    render(<ProjectPlate project={{ ...project, device: 'phone' }} reverse={false} />);
    const article = screen.getByRole('article');

    expect(within(article).queryByAltText('Captura de escritorio de Plásticos Florida')).not.toBeInTheDocument();
    expect(within(article).getByAltText('Captura móvil de Plásticos Florida')).toBeInTheDocument();
  });
});

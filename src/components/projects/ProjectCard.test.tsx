import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { projectFixture as project } from './fixtures';
import { ProjectCard } from './ProjectCard';

describe('ProjectCard', () => {
  it('titles the card with the project name', () => {
    render(<ProjectCard project={project} label="Industria" />);

    expect(screen.getByRole('heading', { level: 3, name: 'Plásticos Florida' })).toBeInTheDocument();
  });

  it('shows the sector label and the summary', () => {
    render(<ProjectCard project={project} label="Industria" />);

    expect(screen.getByText('Industria')).toBeInTheDocument();
    expect(screen.getByText('Sitio institucional para una fábrica familiar.')).toBeInTheDocument();
  });

  it('does not list the technologies', () => {
    render(<ProjectCard project={project} label="Industria" />);

    expect(screen.queryByText('Next.js')).not.toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('links to the live site', () => {
    render(<ProjectCard project={project} label="Industria" />);

    expect(screen.getByRole('link', { name: /Ver sitio/ })).toHaveAttribute(
      'href',
      'https://plasticos-florida.vercel.app/',
    );
  });

  it('omits the link when there is no url', () => {
    render(<ProjectCard project={{ ...project, url: undefined }} label="Industria" />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('shows the desktop screenshot with a descriptive alt text', () => {
    render(<ProjectCard project={project} label="Industria" />);

    expect(screen.getByAltText('Captura de escritorio de Plásticos Florida')).toBeInTheDocument();
    expect(screen.queryByAltText('Captura móvil de Plásticos Florida')).not.toBeInTheDocument();
  });

  it('shows only the mobile screenshot for device="phone"', () => {
    render(<ProjectCard project={{ ...project, device: 'phone' }} label="Industria" />);

    expect(screen.queryByAltText('Captura de escritorio de Plásticos Florida')).not.toBeInTheDocument();
    expect(screen.getByAltText('Captura móvil de Plásticos Florida')).toBeInTheDocument();
  });
});

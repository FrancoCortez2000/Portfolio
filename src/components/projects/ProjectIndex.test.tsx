import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { projectFixture } from './fixtures';
import { ProjectIndex } from './ProjectIndex';

const other = { ...projectFixture, slug: 'otro', name: 'Otro proyecto', featured: false, url: undefined };

describe('ProjectIndex', () => {
  it('renders nothing without projects', () => {
    const { container } = render(<ProjectIndex projects={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders a row per project', () => {
    render(<ProjectIndex projects={[{ ...projectFixture, featured: false }, other]} />);
    const rows = screen.getAllByRole('listitem');

    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveTextContent('Plásticos Florida');
    expect(rows[1]).toHaveTextContent('Otro proyecto');
  });

  it('rows without url have no link', () => {
    render(<ProjectIndex projects={[other]} />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});

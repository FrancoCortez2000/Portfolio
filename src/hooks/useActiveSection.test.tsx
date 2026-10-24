import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { triggerIntersection } from '@/test/observers';
import { useActiveSection } from './useActiveSection';

function Probe({ ids }: { ids: readonly string[] }) {
  const active = useActiveSection(ids);
  return <p data-testid="active">{active ?? 'ninguna'}</p>;
}

function renderSections() {
  render(
    <>
      <section id="proyectos" />
      <section id="servicios" />
      <Probe ids={['proyectos', 'servicios']} />
    </>,
  );
}

describe('useActiveSection', () => {
  it('returns null before any section crosses the middle band', () => {
    renderSections();
    expect(screen.getByTestId('active')).toHaveTextContent('ninguna');
  });

  it('returns the id of the section crossing the middle band', () => {
    renderSections();
    triggerIntersection(document.getElementById('servicios')!, true);
    expect(screen.getByTestId('active')).toHaveTextContent('servicios');
    triggerIntersection(document.getElementById('proyectos')!, true);
    expect(screen.getByTestId('active')).toHaveTextContent('proyectos');
  });
});

import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Certification } from '@/content/types';
import { Education } from './Education';

const certs: Certification[] = [
  {
    platform: 'Udemy',
    title: 'Curso de ejemplo',
    instructors: ['Ana Pérez', 'Equipo Ejemplo'],
    date: '2026-11-04',
    hours: 15,
    url: 'https://example.com/certificado/1',
  },
  {
    platform: 'Platzi',
    title: 'Otro curso',
    instructors: ['Juan Gómez'],
    date: '2025-01-20',
    hours: 8,
    url: 'https://example.com/certificado/2',
  },
];

const languagesCard = () => screen.getByRole('heading', { level: 3, name: 'Autodidacta' }).closest('article')!;
const certificationsCard = () =>
  screen.getByRole('heading', { level: 3, name: 'Certificaciones' }).closest('article')!;

describe('Education', () => {
  it('titles the section "Formación" with its intro', () => {
    render(<Education data={certs} languages={['HTML']} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Formación' })).toHaveAttribute('id', 'formacion-title');
    expect(screen.getByText('Cómo me formé como desarrollador.')).toBeInTheDocument();
  });

  it('leads with the self-taught languages, before the certifications', () => {
    render(<Education data={certs} languages={['HTML', 'CSS', 'Python']} />);
    const card = languagesCard();

    expect(screen.getAllByRole('article')[0]).toBe(card);
    expect(within(card).getByText('Cursos online y proyectos propios')).toBeInTheDocument();
    expect(
      within(within(card).getByRole('list')).getAllByRole('listitem').map((li) => li.textContent),
    ).toEqual(['HTML', 'CSS', 'Python']);
    expect(within(card).queryByRole('link')).not.toBeInTheDocument();
    expect(card).not.toHaveTextContent(/sin certificado|por mi cuenta/i);
  });

  it('lists the certifications compactly, each with its data and verification link', () => {
    render(<Education data={certs} languages={['HTML']} />);
    const items = within(within(certificationsCard()).getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(2);

    const first = within(items[0]);
    expect(first.getByRole('heading', { level: 4, name: 'Curso de ejemplo' })).toBeInTheDocument();
    expect(first.getByText('Udemy · 15 horas · nov 2026')).toBeInTheDocument();
    expect(first.getByRole('link', { name: /Ver certificado/ })).toHaveAttribute(
      'href',
      'https://example.com/certificado/1',
    );
    expect(within(items[1]).getByText('Platzi · 8 horas · ene 2025')).toBeInTheDocument();
  });

  it('shows only the languages when there are no certifications', () => {
    render(<Education data={[]} languages={['HTML']} />);

    expect(languagesCard()).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Certificaciones' })).not.toBeInTheDocument();
  });

  it('shows only the certifications when there are no languages', () => {
    render(<Education data={certs} languages={[]} />);

    expect(certificationsCard()).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Autodidacta' })).not.toBeInTheDocument();
  });

  it('renders nothing when there is no education to show', () => {
    const { container } = render(<Education data={[]} languages={[]} />);

    expect(container).toBeEmptyDOMElement();
  });
});

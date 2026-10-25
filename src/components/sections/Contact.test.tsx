import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { site } from '@/content/site';
import { Contact } from './Contact';

const data: typeof site = {
  ...site,
  email: 'yo@example.com',
  whatsapp: null,
  linkedin: null,
  github: null,
};

describe('Contact', () => {
  it('shows the email as a mailto link with a copy button', () => {
    render(<Contact data={data} />);

    expect(screen.getByRole('heading', { level: 2, name: '¿Tenés un proyecto? Hablemos.' })).toHaveAttribute(
      'id',
      'contacto-title',
    );
    expect(screen.getByRole('link', { name: 'yo@example.com' })).toHaveAttribute('href', 'mailto:yo@example.com');
    expect(screen.getByRole('button', { name: 'Copiar email' })).toBeInTheDocument();
    expect(screen.getByRole('form', { name: 'Formulario de contacto' })).toBeInTheDocument();
  });

  it('renders no channel links when none are set', () => {
    render(<Contact data={data} />);

    expect(screen.queryByRole('link', { name: /pestaña nueva/ })).not.toBeInTheDocument();
  });

  it('renders each channel that is set as an external link', () => {
    render(
      <Contact
        data={{
          ...data,
          whatsapp: '5491112345678',
          linkedin: 'https://www.linkedin.com/in/ejemplo',
          github: 'https://github.com/ejemplo',
        }}
      />,
    );

    expect(screen.getByRole('link', { name: 'WhatsApp (se abre en una pestaña nueva)' })).toHaveAttribute(
      'href',
      'https://wa.me/5491112345678',
    );
    expect(screen.getByRole('link', { name: 'LinkedIn (se abre en una pestaña nueva)' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/ejemplo',
    );
    expect(screen.getByRole('link', { name: 'GitHub (se abre en una pestaña nueva)' })).toHaveAttribute(
      'href',
      'https://github.com/ejemplo',
    );
  });
});

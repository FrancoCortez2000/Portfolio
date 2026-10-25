import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { site } from '@/content/site';
import { Contact } from './Contact';

const data: typeof site = {
  ...site,
  email: 'yo@example.com',
  location: 'Córdoba, Argentina',
  whatsapp: null,
  linkedin: null,
  github: null,
  available: null,
};

describe('Contact', () => {
  it('shows the title, the email card with a copy button and the email call to action', () => {
    render(<Contact data={data} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Hablemos' })).toHaveAttribute('id', 'contacto-title');
    expect(screen.getByRole('link', { name: /yo@example\.com/ })).toHaveAttribute('href', 'mailto:yo@example.com');
    expect(screen.getByRole('button', { name: 'Copiar email' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Enviame un email' })).toHaveAttribute('href', 'mailto:yo@example.com');
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });

  it('shows the location only when it is set', () => {
    const { unmount } = render(<Contact data={data} />);
    expect(screen.getByText('Córdoba, Argentina')).toBeInTheDocument();
    unmount();

    render(<Contact data={{ ...data, location: null }} />);
    expect(screen.queryByText('Ubicación')).not.toBeInTheDocument();
  });

  it('renders no channel links when none are set', () => {
    render(<Contact data={data} />);

    expect(screen.queryByRole('link', { name: /pestaña nueva/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('list', { name: 'Redes' })).not.toBeInTheDocument();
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

    expect(screen.getByRole('list', { name: 'Redes' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub (se abre en una pestaña nueva)' })).toHaveAttribute(
      'href',
      'https://github.com/ejemplo',
    );
    expect(screen.getByRole('link', { name: 'LinkedIn (se abre en una pestaña nueva)' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/ejemplo',
    );
    expect(screen.getByRole('link', { name: 'WhatsApp (se abre en una pestaña nueva)' })).toHaveAttribute(
      'href',
      'https://wa.me/5491112345678',
    );
  });

  it('shows the availability line only when available is true', () => {
    const { unmount } = render(<Contact data={data} />);
    expect(screen.queryByText('Disponible para nuevos proyectos')).not.toBeInTheDocument();
    unmount();

    render(<Contact data={{ ...data, available: true }} />);
    expect(screen.getByText('Disponible para nuevos proyectos')).toBeInTheDocument();
  });
});

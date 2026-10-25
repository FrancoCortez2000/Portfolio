import { render, screen } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from './ContactForm';

const fetchMock = vi.fn();

function reply(status: number, body: unknown) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

function setup() {
  const user = userEvent.setup();
  const view = render(<ContactForm fallbackEmail="yo@example.com" />);
  return { user, ...view };
}

async function fillValid(user: UserEvent) {
  await user.type(screen.getByLabelText('Nombre'), 'Ana Pérez');
  await user.type(screen.getByLabelText('Email'), 'ana@example.com');
  await user.click(screen.getByRole('radio', { name: 'Sitio web' }));
  await user.type(screen.getByLabelText('Mensaje'), 'Quiero un sitio para mi estudio.');
}

const submitButton = () => screen.getByRole('button', { name: 'Enviar mensaje' });

describe('ContactForm', () => {
  beforeEach(() => vi.stubGlobal('fetch', fetchMock));
  afterEach(() => {
    vi.unstubAllGlobals();
    fetchMock.mockReset();
  });

  it('shows field errors without calling fetch and focuses the first invalid field', async () => {
    const { user } = setup();
    await user.type(screen.getByLabelText('Email'), 'ana@');
    await user.click(submitButton());

    expect(fetchMock).not.toHaveBeenCalled();
    const name = screen.getByLabelText('Nombre');
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('Ingresá tu nombre.');
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Ingresá un email válido.');
    expect(screen.getByRole('radiogroup', { name: 'Tipo de proyecto' })).toHaveAccessibleDescription(
      'Elegí un tipo de proyecto.',
    );
    expect(screen.getByLabelText('Mensaje')).toHaveAccessibleDescription(
      'Contame un poco más (mínimo 10 caracteres).',
    );
  });

  it('clears a field error once the form is valid', async () => {
    const { user } = setup();
    await user.click(submitButton());
    fetchMock.mockReturnValue(new Promise(() => {}));
    await fillValid(user);
    await user.click(submitButton());

    expect(screen.getByLabelText('Nombre')).not.toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByText('Ingresá tu nombre.')).not.toBeInTheDocument();
  });

  it('disables submit while sending and sends only once on double click', async () => {
    const { user } = setup();
    fetchMock.mockReturnValue(new Promise(() => {}));
    await fillValid(user);
    await user.dblClick(submitButton());

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Enviando…' })).toBeDisabled();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/contact');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body)).toEqual({
      name: 'Ana Pérez',
      email: 'ana@example.com',
      projectType: 'sitio-web',
      message: 'Quiero un sitio para mi estudio.',
      empresa: '',
    });
  });

  it('shows the success message on 200', async () => {
    const { user } = setup();
    fetchMock.mockResolvedValue(reply(200, { ok: true }));
    await fillValid(user);
    await user.click(submitButton());

    expect(await screen.findByText('Listo, tu mensaje fue enviado. ¡Gracias!')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Listo, tu mensaje fue enviado. ¡Gracias!');
    expect(screen.queryByRole('button', { name: 'Enviar mensaje' })).not.toBeInTheDocument();
  });

  it('shows server field errors on 400', async () => {
    const { user } = setup();
    fetchMock.mockResolvedValue(reply(400, { ok: false, errors: { email: 'Ingresá un email válido.' } }));
    await fillValid(user);
    await user.click(submitButton());

    expect(await screen.findByText('Ingresá un email válido.')).toBeInTheDocument();
    const email = screen.getByLabelText('Email');
    expect(email).toHaveAccessibleDescription('Ingresá un email válido.');
    expect(email).toHaveFocus();
    expect(submitButton()).toBeEnabled();
  });

  it.each([
    ['a 502', () => fetchMock.mockResolvedValue(reply(502, { ok: false, error: 'send' }))],
    ['a 500', () => fetchMock.mockResolvedValue(reply(500, { ok: false, error: 'config' }))],
    ['a network error', () => fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))],
  ])('shows an alert with a mailto fallback on %s', async (_, arrange) => {
    const { user } = setup();
    arrange();
    await fillValid(user);
    await user.click(submitButton());

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(
      'No se pudo enviar el mensaje. Probá de nuevo o escribime a yo@example.com.',
    );
    expect(screen.getByRole('link', { name: 'yo@example.com' })).toHaveAttribute('href', 'mailto:yo@example.com');
    expect(submitButton()).toBeEnabled();
  });

  it('includes the hidden honeypot field', () => {
    const { container } = setup();
    const trap = container.querySelector<HTMLInputElement>('input[name="empresa"]');

    expect(trap).not.toBeNull();
    expect(trap!.tabIndex).toBe(-1);
    expect(trap).toHaveAttribute('autocomplete', 'off');
    expect(trap!.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});

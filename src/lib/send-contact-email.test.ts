// @vitest-environment node
import { Resend } from 'resend';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ContactInput } from './contact-schema';
import { sendContactEmail } from './send-contact-email';

const send = vi.fn();

vi.mock('resend', () => ({
  Resend: vi.fn(function () {
    return { emails: { send } };
  }),
}));

const input: ContactInput = {
  name: 'Ana Pérez',
  email: 'ana@example.com',
  projectType: 'app',
  message: 'Quiero una app de turnos.',
};

describe('sendContactEmail', () => {
  beforeEach(() => {
    vi.stubEnv('RESEND_API_KEY', 're_test');
    vi.stubEnv('CONTACT_TO_EMAIL', 'yo@example.com');
    vi.stubEnv('CONTACT_FROM_EMAIL', '');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('returns config without building the client when the env vars are missing', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('CONTACT_TO_EMAIL', '');

    expect(await sendContactEmail(input)).toEqual({ ok: false, reason: 'config' });
    expect(Resend).not.toHaveBeenCalled();
  });

  it('returns config when only the recipient is missing', async () => {
    vi.stubEnv('CONTACT_TO_EMAIL', '');

    expect(await sendContactEmail(input)).toEqual({ ok: false, reason: 'config' });
    expect(Resend).not.toHaveBeenCalled();
  });

  it('returns send when Resend answers with an error', async () => {
    send.mockResolvedValue({ data: null, error: { name: 'validation_error', message: 'nope' } });

    expect(await sendContactEmail(input)).toEqual({ ok: false, reason: 'send' });
  });

  it('returns send when the request throws', async () => {
    send.mockRejectedValue(new Error('network'));

    expect(await sendContactEmail(input)).toEqual({ ok: false, reason: 'send' });
  });

  it('sends the message to the owner with the visitor as reply-to', async () => {
    send.mockResolvedValue({ data: { id: 'email_1' }, error: null });

    expect(await sendContactEmail(input)).toEqual({ ok: true });
    expect(Resend).toHaveBeenCalledWith('re_test');
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        from: 'Portfolio <onboarding@resend.dev>',
        to: 'yo@example.com',
        replyTo: 'ana@example.com',
        subject: 'Nuevo contacto: Ana Pérez (App)',
        text: expect.stringContaining('Quiero una app de turnos.'),
      }),
    );
  });

  it('uses CONTACT_FROM_EMAIL when it is set', async () => {
    vi.stubEnv('CONTACT_FROM_EMAIL', 'Franco <hola@example.com>');
    send.mockResolvedValue({ data: { id: 'email_1' }, error: null });

    await sendContactEmail(input);

    expect(send).toHaveBeenCalledWith(expect.objectContaining({ from: 'Franco <hola@example.com>' }));
  });
});

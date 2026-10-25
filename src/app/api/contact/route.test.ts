// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { sendContactEmail } from '@/lib/send-contact-email';
import { POST } from './route';

vi.mock('@/lib/send-contact-email', () => ({ sendContactEmail: vi.fn() }));

const sender = vi.mocked(sendContactEmail);

const valid = {
  name: ' Ana Pérez ',
  email: 'ana@example.com',
  projectType: 'sitio-web',
  message: 'Quiero un sitio para mi estudio.',
};

function post(body: unknown) {
  return POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );
}

describe('POST /api/contact', () => {
  afterEach(() => vi.clearAllMocks());

  it('sends the parsed input and answers 200', async () => {
    sender.mockResolvedValue({ ok: true });

    const response = await post(valid);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(sender).toHaveBeenCalledWith({
      name: 'Ana Pérez',
      email: 'ana@example.com',
      projectType: 'sitio-web',
      message: 'Quiero un sitio para mi estudio.',
    });
  });

  it('answers 200 without sending when the honeypot is filled', async () => {
    const response = await post({ ...valid, empresa: 'Spam S.A.' });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(sender).not.toHaveBeenCalled();
  });

  it('answers 400 with field errors for an invalid email', async () => {
    const response = await post({ ...valid, email: 'ana@' });

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ ok: false, errors: { email: 'Ingresá un email válido.' } });
    expect(sender).not.toHaveBeenCalled();
  });

  it('answers 400 invalid-json for a malformed body', async () => {
    const response = await post('{"name":');

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ ok: false, error: 'invalid-json' });
  });

  it('answers 400 with field errors when the body is not an object', async () => {
    const response = await post(null);

    expect(response.status).toBe(400);
    expect((await response.json()).ok).toBe(false);
    expect(sender).not.toHaveBeenCalled();
  });

  it('answers 500 when the email service is not configured', async () => {
    sender.mockResolvedValue({ ok: false, reason: 'config' });

    const response = await post(valid);

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ ok: false, error: 'config' });
  });

  it('answers 502 when sending fails', async () => {
    sender.mockResolvedValue({ ok: false, reason: 'send' });

    const response = await post(valid);

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ ok: false, error: 'send' });
  });
});

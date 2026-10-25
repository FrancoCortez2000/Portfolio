import { contactSchema, fieldErrors, HONEYPOT_FIELD } from '@/lib/contact-schema';
import { sendContactEmail } from '@/lib/send-contact-email';

function filledHoneypot(body: unknown) {
  if (typeof body !== 'object' || body === null) return false;
  const value = (body as Record<string, unknown>)[HONEYPOT_FIELD];
  return typeof value === 'string' && value.trim() !== '';
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid-json' }, { status: 400 });
  }

  // A un bot se le responde como si el envío hubiera salido bien.
  if (filledHoneypot(body)) return Response.json({ ok: true });

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 400 });
  }

  const result = await sendContactEmail(parsed.data);
  if (!result.ok) {
    return Response.json({ ok: false, error: result.reason }, { status: result.reason === 'config' ? 500 : 502 });
  }
  return Response.json({ ok: true });
}

import { Resend } from 'resend';
import { type ContactInput, PROJECT_TYPES } from './contact-schema';

// Sin dominio verificado, Resend solo envía desde esta dirección al dueño de la cuenta.
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>';

export async function sendContactEmail(
  input: ContactInput,
): Promise<{ ok: true } | { ok: false; reason: 'config' | 'send' }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return { ok: false, reason: 'config' };

  const type = PROJECT_TYPES.find((t) => t.value === input.projectType)?.label ?? input.projectType;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
      to,
      replyTo: input.email,
      subject: `Nuevo contacto: ${input.name} (${type})`,
      text: [`Nombre: ${input.name}`, `Email: ${input.email}`, `Tipo de proyecto: ${type}`, '', input.message].join('\n'),
    });
    if (error) {
      console.error('No se pudo enviar el email de contacto:', error);
      return { ok: false, reason: 'send' };
    }
    return { ok: true };
  } catch (error) {
    console.error('No se pudo enviar el email de contacto:', error);
    return { ok: false, reason: 'send' };
  }
}

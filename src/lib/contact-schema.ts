import { z } from 'zod';

export const PROJECT_TYPES = [
  { value: 'sitio-web', label: 'Sitio web' },
  { value: 'app', label: 'App' },
  { value: 'otro', label: 'Otro' },
] as const;

export type ContactInput = {
  name: string;
  email: string;
  projectType: (typeof PROJECT_TYPES)[number]['value'];
  message: string;
};
export type ContactField = keyof ContactInput;

/** Campo trampa: oculto para las personas; si llega con texto, el envío se descarta en silencio. */
export const HONEYPOT_FIELD = 'empresa';

const NAME_ERROR = 'Ingresá tu nombre.';
const EMAIL_ERROR = 'Ingresá un email válido.';
const MESSAGE_ERROR = 'Contame un poco más (mínimo 10 caracteres).';

export const contactSchema: z.ZodType<ContactInput> = z.object({
  name: z.string({ error: NAME_ERROR }).trim().min(2, NAME_ERROR).max(100, 'El nombre es demasiado largo.'),
  // El formato se valida después del recorte: `z.email()` mira el texto tal como llega.
  email: z.string({ error: EMAIL_ERROR }).trim().max(200, EMAIL_ERROR).pipe(z.email({ error: EMAIL_ERROR })),
  projectType: z.enum(['sitio-web', 'app', 'otro'], { error: 'Elegí un tipo de proyecto.' }),
  message: z
    .string({ error: MESSAGE_ERROR })
    .trim()
    .min(10, MESSAGE_ERROR)
    .max(5000, 'El mensaje supera los 5000 caracteres.'),
});

/** El primer mensaje de cada campo, para mostrarlo junto a ese campo. */
export function fieldErrors(error: z.ZodError): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

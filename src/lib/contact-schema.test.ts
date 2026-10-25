import { describe, expect, it } from 'vitest';
import { contactSchema, fieldErrors } from './contact-schema';

const valid = {
  name: 'Ana Pérez',
  email: 'ana@example.com',
  projectType: 'sitio-web',
  message: 'Quiero un sitio para mi estudio.',
};

function errorsFor(input: Record<string, unknown>) {
  const result = contactSchema.safeParse(input);
  if (result.success) throw new Error('se esperaba un error de validación');
  return fieldErrors(result.error);
}

describe('contactSchema', () => {
  it('accepts a valid input and trims its strings', () => {
    const result = contactSchema.safeParse({
      name: '  Ana Pérez ',
      email: ' ana@example.com  ',
      projectType: 'app',
      message: '  Quiero una app de turnos.  ',
    });

    expect(result).toEqual({
      success: true,
      data: { name: 'Ana Pérez', email: 'ana@example.com', projectType: 'app', message: 'Quiero una app de turnos.' },
    });
  });

  it('gives the exact message for each invalid field', () => {
    expect(errorsFor({ name: ' A ', email: 'ana@', projectType: 'videojuego', message: 'Hola' })).toEqual({
      name: 'Ingresá tu nombre.',
      email: 'Ingresá un email válido.',
      projectType: 'Elegí un tipo de proyecto.',
      message: 'Contame un poco más (mínimo 10 caracteres).',
    });
  });

  it('gives the same messages when fields are missing', () => {
    expect(errorsFor({})).toEqual({
      name: 'Ingresá tu nombre.',
      email: 'Ingresá un email válido.',
      projectType: 'Elegí un tipo de proyecto.',
      message: 'Contame un poco más (mínimo 10 caracteres).',
    });
  });

  it('rejects values over each maximum', () => {
    expect(
      errorsFor({
        ...valid,
        name: 'a'.repeat(101),
        email: `${'a'.repeat(190)}@example.com`,
        message: 'a'.repeat(5001),
      }),
    ).toEqual({
      name: 'El nombre es demasiado largo.',
      email: 'Ingresá un email válido.',
      message: 'El mensaje supera los 5000 caracteres.',
    });
  });

  it('accepts values right at each maximum', () => {
    const result = contactSchema.safeParse({
      ...valid,
      name: 'a'.repeat(100),
      email: `${'a'.repeat(188)}@example.com`,
      message: 'a'.repeat(5000),
    });

    expect(result.success).toBe(true);
  });
});

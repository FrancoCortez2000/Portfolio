'use client';

import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import {
  type ContactField,
  contactSchema,
  fieldErrors,
  HONEYPOT_FIELD,
  PROJECT_TYPES,
} from '@/lib/contact-schema';

type Errors = Partial<Record<ContactField, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const FIELD_ORDER: ContactField[] = ['name', 'email', 'projectType', 'message'];

const fieldClass =
  'mt-2 block w-full border border-papel/60 bg-transparent px-4 py-3 text-papel transition-colors hover:border-papel aria-[invalid=true]:border-azul-claro';

const errorId = (field: ContactField) => `contacto-${field}-error`;

function FieldError({ field, message }: { field: ContactField; message?: string }) {
  if (!message) return null;
  return (
    <p id={errorId(field)} className="mt-2 text-sm text-azul-claro">
      {message}
    </p>
  );
}

function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium">
      {children}
    </label>
  );
}

export function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  // El estado tarda un render en deshabilitar el botón: la ref frena un segundo envío inmediato.
  const sending = useRef(false);

  const invalid = (field: ContactField) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? errorId(field) : undefined,
  });

  function showErrors(form: HTMLFormElement, next: Errors) {
    setErrors(next);
    const first = FIELD_ORDER.find((field) => next[field]);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      showErrors(form, fieldErrors(parsed.error));
      return;
    }

    sending.current = true;
    setErrors({});
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...parsed.data, [HONEYPOT_FIELD]: values[HONEYPOT_FIELD] ?? '' }),
      });
      if (response.ok) {
        setStatus('sent');
        return;
      }
      const body = await response.json().catch(() => null);
      if (response.status === 400 && body?.errors) {
        setStatus('idle');
        showErrors(form, body.errors);
        return;
      }
      setStatus('failed');
    } catch {
      setStatus('failed');
    } finally {
      sending.current = false;
    }
  }

  return (
    <div>
      {/* La región existe desde el principio para que el aviso de éxito se anuncie. */}
      <div role="status">
        {status === 'sent' && (
          <p
            ref={(node) => node?.focus()}
            tabIndex={-1}
            className="font-display text-3xl font-semibold tracking-tight focus:outline-none md:text-4xl"
          >
            Listo, tu mensaje fue enviado. ¡Gracias!
          </p>
        )}
      </div>

      {status !== 'sent' && (
        <form noValidate onSubmit={handleSubmit} aria-label="Formulario de contacto" className="relative space-y-8">
          <div className="grid gap-8 md:grid-cols-2 md:gap-6">
            <div>
              <Label htmlFor="contacto-name">Nombre</Label>
              <input id="contacto-name" name="name" type="text" autoComplete="name" className={fieldClass} {...invalid('name')} />
              <FieldError field="name" message={errors.name} />
            </div>
            <div>
              <Label htmlFor="contacto-email">Email</Label>
              <input
                id="contacto-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                className={fieldClass}
                {...invalid('email')}
              />
              <FieldError field="email" message={errors.email} />
            </div>
          </div>

          <fieldset role="radiogroup" {...invalid('projectType')}>
            <legend className="text-sm font-medium">Tipo de proyecto</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {PROJECT_TYPES.map((type) => (
                <label
                  key={type.value}
                  className="cursor-pointer border border-papel/60 px-4 py-2.5 transition-colors hover:border-papel has-checked:border-papel has-checked:bg-papel has-checked:text-tinta has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-azul-claro"
                >
                  <input type="radio" name="projectType" value={type.value} className="sr-only" />
                  {type.label}
                </label>
              ))}
            </div>
            <FieldError field="projectType" message={errors.projectType} />
          </fieldset>

          <div>
            <Label htmlFor="contacto-message">Mensaje</Label>
            <textarea id="contacto-message" name="message" rows={5} className={fieldClass} {...invalid('message')} />
            <FieldError field="message" message={errors.message} />
          </div>

          {/* Campo trampa: fuera de pantalla y oculto a lectores de pantalla; solo lo completa un bot. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contacto-empresa">Empresa</label>
            <input id="contacto-empresa" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {status === 'failed' && (
            <p role="alert" className="border-l-2 border-azul-claro pl-4">
              No se pudo enviar el mensaje. Probá de nuevo o escribime a{' '}
              <a
                href={`mailto:${fallbackEmail}`}
                className="underline underline-offset-[0.25em] transition-colors hover:text-azul-claro"
              >
                {fallbackEmail}
              </a>
              .
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center justify-center bg-papel px-7 py-4 font-medium text-tinta transition-colors duration-300 ease-plano hover:bg-azul-claro disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
          </button>
        </form>
      )}
    </div>
  );
}

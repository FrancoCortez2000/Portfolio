/*
 * Datos del sitio. Los valores entre corchetes son marcadores: los reemplaza
 * el contenido real del usuario (ver `npm run check:content`).
 */
export type SectionId = 'inicio' | 'proyectos' | 'servicios' | 'sobre-mi' | 'contacto';

export const navItems: ReadonlyArray<{ id: Exclude<SectionId, 'inicio'>; label: string }> = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
];

export const site: {
  name: string;
  role: string;
  description: string;
  email: string;
  /** Dígitos en formato internacional, sin "+". */
  whatsapp: string | null;
  linkedin: string | null;
  github: string | null;
  /** null o false: no se muestra el indicador de disponibilidad. */
  available: boolean | null;
} = {
  name: '[Tu nombre]',
  role: 'Diseño y desarrollo web',
  description: '[Tu nombre] — diseño y desarrollo de sitios web y aplicaciones a medida.',
  email: '[tu@email.com]',
  whatsapp: null,
  linkedin: null,
  github: null,
  available: null,
};

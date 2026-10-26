/*
 * Datos del sitio. Los valores entre corchetes son marcadores: los reemplaza
 * el contenido real del usuario (ver `npm run check:content`).
 */
export type SectionId = 'inicio' | 'proyectos' | 'sobre-mi' | 'contacto';

/**
 * Enlace a una sección del inicio. La "/" hace que funcione también desde la página 404.
 * Va en un <a> común y no en <Link>: en el inicio, Lenis anima el salto al ancla.
 */
export const sectionHref = (id: SectionId) => `/#${id}`;

export const navItems: ReadonlyArray<{ id: Exclude<SectionId, 'inicio'>; label: string }> = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
];

export const site: {
  name: string;
  role: string;
  description: string;
  email: string;
  /** Ciudad y país; null: no se muestra. */
  location: string | null;
  /** Dígitos en formato internacional, sin "+". */
  whatsapp: string | null;
  linkedin: string | null;
  github: string | null;
  /** null o false: no se muestra el indicador de disponibilidad. */
  available: boolean | null;
} = {
  name: 'Franco Cortez',
  role: 'Diseño y desarrollo web',
  description: 'Franco Cortez — diseño y desarrollo de sitios web y aplicaciones a medida.',
  email: '[tu@email.com]',
  location: 'Buenos Aires, Argentina',
  whatsapp: '[549XXXXXXXXXX]',
  linkedin: '[https://www.linkedin.com/in/tu-usuario]',
  github: '[https://github.com/tu-usuario]',
  available: true,
};

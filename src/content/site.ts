/*
 * Datos del sitio. Los valores entre corchetes son marcadores: los reemplaza
 * el contenido real del usuario (ver `npm run check:content`).
 */
export type SectionId = 'inicio' | 'proyectos' | 'sobre-mi' | 'formacion' | 'contacto';

/**
 * Enlace a una sección del inicio. La "/" hace que funcione también desde la página 404.
 * Va en un <a> común y no en <Link>: en el inicio, Lenis anima el salto al ancla.
 */
export const sectionHref = (id: SectionId) => `/#${id}`;

export const navItems: ReadonlyArray<{ id: Exclude<SectionId, 'inicio'>; label: string }> = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'formacion', label: 'Estudios' },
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
  role: 'Desarrollador Full Stack',
  description:
    'Franco Cortez, desarrollador Full Stack: diseño y desarrollo sitios web y aplicaciones, desde la interfaz hasta la base de datos.',
  email: 'francocortez75@gmail.com',
  location: 'Buenos Aires, Argentina',
  // 11 4979-1479 en formato internacional: 54 (Argentina) + 9 (celular) + 11 (Buenos Aires).
  whatsapp: '5491149791479',
  linkedin: 'https://www.linkedin.com/in/franco-cortez-6ab3a8312/',
  github: 'https://github.com/FrancoCortez2000',
  available: true,
};

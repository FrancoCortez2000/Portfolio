/*
 * "Sobre mí". Los valores entre corchetes son marcadores que completa el usuario.
 * Las habilidades arrancan con las tecnologías que se ven en sus proyectos.
 */
import type { StaticImageData } from 'next/image';

export interface SkillGroup {
  name: 'Diseño' | 'Frontend' | 'Backend' | 'Herramientas';
  items: string[];
}

export const about: { bio: string[]; photo: StaticImageData | null; skills: SkillGroup[] } = {
  bio: ['[Párrafo breve sobre vos: quién sos, qué hacés y cómo trabajás]'],
  photo: null,
  skills: [
    { name: 'Diseño', items: ['[Tus herramientas de diseño]'] },
    { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Next.js', 'Tailwind CSS'] },
    { name: 'Backend', items: ['Supabase'] },
    { name: 'Herramientas', items: ['Vercel'] },
  ],
};

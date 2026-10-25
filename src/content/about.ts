/*
 * "Sobre mí". Los valores entre corchetes son marcadores que completa el usuario.
 * Las habilidades son las que indicó el usuario.
 */
import type { StaticImageData } from 'next/image';

export interface SkillGroup {
  name: 'Desarrollo Frontend' | 'Desarrollo Backend' | 'Herramientas y DevOps';
  items: string[];
}

export const about: { bio: string[]; photo: StaticImageData | null; skills: SkillGroup[] } = {
  bio: ['[Párrafo breve sobre vos: quién sos, qué hacés, qué servicios ofrecés y cómo trabajás]'],
  photo: null,
  skills: [
    {
      name: 'Desarrollo Frontend',
      items: ['React', 'Next.js', 'Vue.js', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      name: 'Desarrollo Backend',
      items: ['TypeScript', 'JavaScript', 'Node.js', 'Python', 'PHP', 'Laravel', 'PostgreSQL', 'MySQL', 'Supabase'],
    },
    {
      name: 'Herramientas y DevOps',
      items: ['Docker', 'Git', 'CI/CD (GitHub Actions)', 'Linux/Bash', 'n8n', 'Vercel'],
    },
  ],
};

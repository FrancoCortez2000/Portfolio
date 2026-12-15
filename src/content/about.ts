/*
 * "Sobre mí". La bio la redactó el constructor a pedido del usuario, solo con datos
 * conocidos: su rol (diseño y desarrollo de punta a punta, APIs y bases de datos incluidas, con
 * cada proyecto publicado; "celular" = sitios responsivos, no apps nativas) y el
 * alcance de sus tres proyectos (sitio de empresa, pedidos online, gestión de una fábrica).
 * Las herramientas van solo en la tarjeta de habilidades, sin repetirlas en el texto.
 * Las habilidades son las que indicó el usuario.
 */
import type { StaticImageData } from 'next/image';

export interface SkillGroup {
  name: 'Desarrollo Frontend' | 'Desarrollo Backend' | 'Herramientas y DevOps';
  items: string[];
}

export const about: { bio: string[]; photo: StaticImageData | null; skills: SkillGroup[] } = {
  bio: [
    'Soy desarrollador Full Stack: diseño y desarrollo sitios web y aplicaciones, desde la interfaz hasta la base de datos.',
    'Me ocupo del proceso completo: diseño la interfaz, programo el frontend y el backend, desarrollo las APIs, integro la base de datos y dejo cada proyecto publicado y funcionando, tanto en computadora como en celular.',
    'Mis proyectos van desde el sitio de una empresa hasta sistemas completos, como pedidos online con panel de administración o la gestión de producción, stock y costos de una fábrica.',
  ],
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

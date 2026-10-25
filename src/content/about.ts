/*
 * "Sobre mí". La bio la redactó el constructor a pedido del usuario, solo con datos
 * conocidos: su rol en los proyectos, su stack y el foco en web y apps.
 * Las habilidades son las que indicó el usuario.
 */
import type { StaticImageData } from 'next/image';

export interface SkillGroup {
  name: 'Desarrollo Frontend' | 'Desarrollo Backend' | 'Herramientas y DevOps';
  items: string[];
}

export const about: { bio: string[]; photo: StaticImageData | null; skills: SkillGroup[] } = {
  bio: [
    'Soy Franco Cortez, desarrollador web. Diseño y desarrollo sitios y aplicaciones de principio a fin: desde la idea y el diseño de cada pantalla hasta el código y la puesta en línea.',
    'Hago sitios para empresas y comercios, y aplicaciones web a medida. Trabajo con React, Next.js y Tailwind CSS en el frontend, y con Node.js, Laravel o Supabase del lado del servidor. Me importa que cada proyecto cargue rápido, se vea bien en cualquier pantalla y sea fácil de usar.',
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

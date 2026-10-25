import type { StaticImageData } from 'next/image';
import type { Project } from '@/content/types';

const image: StaticImageData = { src: '/x.jpg', width: 1440, height: 6000 };

/** Proyecto de prueba completo, para los tests de componentes. */
export const projectFixture: Project = {
  slug: 'plasticos-florida',
  name: 'Plásticos Florida',
  summary: 'Sitio institucional para una fábrica familiar.',
  sector: 'Industria',
  isDemo: false,
  role: 'Diseño y desarrollo',
  year: '2025',
  stack: ['Next.js', 'Tailwind CSS', 'Vercel'],
  url: 'https://plasticos-florida.vercel.app/',
  featured: true,
  images: { desktop: image, mobile: image },
};

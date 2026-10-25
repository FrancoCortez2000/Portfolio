import type { StaticImageData } from 'next/image';

export interface Project {
  /** kebab-case y único; también es la carpeta de sus capturas en src/assets/projects/. */
  slug: string;
  name: string;
  /** Hasta 220 caracteres. */
  summary: string;
  /** "Rubro" en la ficha. */
  sector: string;
  /** true: la ficha dice "<rubro> · proyecto demostrativo". */
  isDemo: boolean;
  role: string;
  year: string;
  stack: string[];
  /** Sin url no se muestra "Ver sitio". */
  url?: string;
  featured: boolean;
  /** Marco de la captura; por defecto 'browser'. */
  device?: 'browser' | 'phone';
  images?: { desktop: StaticImageData; mobile: StaticImageData };
}

/*
 * Proyectos del portfolio. Los destacados (máximo 4) se muestran como láminas grandes;
 * el resto, en el índice compacto. Las capturas se regeneran con `npm run capture`.
 * Los valores entre corchetes son marcadores que completa el usuario.
 */
import elGalponDesktop from '@/assets/projects/el-galpon/desktop.jpg';
import elGalponMobile from '@/assets/projects/el-galpon/mobile.jpg';
import plasticosDesktop from '@/assets/projects/plasticos-florida/desktop.jpg';
import plasticosMobile from '@/assets/projects/plasticos-florida/mobile.jpg';
import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'plasticos-florida',
    name: 'Plásticos Florida',
    summary:
      'Sitio institucional para una fábrica familiar de productos plásticos: catálogo de productos, historia de la empresa y contacto por formulario y WhatsApp.',
    sector: 'Industria',
    isDemo: false,
    role: '[Tu rol]',
    year: '[Año]',
    stack: ['Next.js', 'Tailwind CSS', 'Vercel'],
    url: 'https://plasticos-florida.vercel.app/',
    featured: true,
    images: { desktop: plasticosDesktop, mobile: plasticosMobile },
  },
  {
    slug: 'el-galpon',
    name: 'El Galpón',
    summary:
      'Pedidos online para una hamburguesería: carta con variantes y extras, carrito, pedido por WhatsApp, seguimiento del pedido y panel de administración.',
    sector: 'Gastronomía',
    isDemo: true,
    role: '[Tu rol]',
    year: '[Año]',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Vercel'],
    url: 'https://el-galpon-psi.vercel.app/',
    featured: true,
    images: { desktop: elGalponDesktop, mobile: elGalponMobile },
  },
];

import type { Project } from '@/content/types';

export const MAX_FEATURED = 4;
const MAX_SUMMARY = 220;

/** Revisa la lista de proyectos; devuelve los errores en español, o [] si está todo bien. */
export function validateProjects(projects: Project[]): string[] {
  const errors: string[] = [];

  const featured = projects.filter((p) => p.featured).length;
  if (featured > MAX_FEATURED) {
    errors.push(`Hay ${featured} proyectos destacados; el máximo es ${MAX_FEATURED}.`);
  }

  const slugs = new Set<string>();
  for (const p of projects) {
    if (slugs.has(p.slug)) errors.push(`El slug "${p.slug}" está repetido.`);
    slugs.add(p.slug);

    if (p.summary.length > MAX_SUMMARY) {
      errors.push(`El resumen de "${p.slug}" supera los ${MAX_SUMMARY} caracteres.`);
    }
    if (p.featured && !(p.images?.desktop && p.images?.mobile)) {
      errors.push(`El proyecto destacado "${p.slug}" necesita capturas de escritorio y móvil.`);
    }
  }

  return errors;
}

export function getFeaturedProjects(projects: Project[]): Project[] {
  return projects.filter((p) => p.featured);
}

export function getIndexProjects(projects: Project[]): Project[] {
  return projects.filter((p) => !p.featured);
}

export function formatSector({ sector, isDemo }: Pick<Project, 'sector' | 'isDemo'>): string {
  return isDemo ? `${sector} · proyecto demostrativo` : sector;
}

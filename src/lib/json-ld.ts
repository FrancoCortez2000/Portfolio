import type { site } from '@/content/site';

/** Datos estructurados de la persona (schema.org) para buscadores. Solo los perfiles cargados. */
export function personJsonLd(s: typeof site, url: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: s.name,
    url,
    jobTitle: s.role,
    email: `mailto:${s.email}`,
    sameAs: [s.linkedin, s.github].filter((profile) => profile !== null),
  };
}

import type { StaticImageData } from 'next/image';
import { describe, expect, it } from 'vitest';
import { projects } from '@/content/projects';
import type { Project } from '@/content/types';
import { formatSector, getFeaturedProjects, getIndexProjects, validateProjects } from './projects';

const image: StaticImageData = { src: '/x.jpg', width: 1440, height: 6000 };

const base: Project = {
  slug: 'a',
  name: 'A',
  summary: 'Un resumen breve.',
  sector: 'Industria',
  isDemo: false,
  role: 'Diseño y desarrollo',
  year: '2025',
  stack: ['Next.js'],
  url: 'https://a.com',
  featured: true,
  images: { desktop: image, mobile: image },
};

const withSlug = (slug: string, extra: Partial<Project> = {}): Project => ({ ...base, slug, ...extra });

describe('validateProjects', () => {
  it('accepts a valid list', () => expect(validateProjects([base])).toEqual([]));

  it('rejects more than 4 featured', () => {
    const fiveFeatured = ['a', 'b', 'c', 'd', 'e'].map((slug) => withSlug(slug));
    expect(validateProjects(fiveFeatured)).toContain('Hay 5 proyectos destacados; el máximo es 4.');
  });

  it('accepts exactly 4 featured', () => {
    const four = ['a', 'b', 'c', 'd'].map((slug) => withSlug(slug));
    expect(validateProjects(four)).toEqual([]);
  });

  it('requires images on featured projects', () =>
    expect(validateProjects([{ ...base, images: undefined }])).toContain(
      'El proyecto destacado "a" necesita capturas de escritorio y móvil.',
    ));

  it('does not require images on index projects', () =>
    expect(validateProjects([{ ...base, featured: false, images: undefined }])).toEqual([]));

  it('rejects duplicate slugs', () => expect(validateProjects([base, base])).toContain('El slug "a" está repetido.'));

  it('rejects summaries over 220 characters', () =>
    expect(validateProjects([{ ...base, summary: 'x'.repeat(221) }])).toContain(
      'El resumen de "a" supera los 220 caracteres.',
    ));

  it('accepts a summary of exactly 220 characters', () =>
    expect(validateProjects([{ ...base, summary: 'x'.repeat(220) }])).toEqual([]));

  it('the real project list is valid', () => expect(validateProjects(projects)).toEqual([]));
});

describe('featured and index projects', () => {
  it('splits featured and index projects keeping order', () => {
    const list = [
      withSlug('uno'),
      withSlug('dos', { featured: false }),
      withSlug('tres'),
      withSlug('cuatro', { featured: false }),
    ];

    expect(getFeaturedProjects(list).map((p) => p.slug)).toEqual(['uno', 'tres']);
    expect(getIndexProjects(list).map((p) => p.slug)).toEqual(['dos', 'cuatro']);
  });
});

describe('formatSector', () => {
  it('formats demo sectors', () =>
    expect(formatSector({ sector: 'Gastronomía', isDemo: true })).toBe('Gastronomía · proyecto demostrativo'));

  it('leaves real sectors as they are', () => expect(formatSector({ sector: 'Industria', isDemo: false })).toBe('Industria'));
});

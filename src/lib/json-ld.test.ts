import { describe, expect, it } from 'vitest';
import { site } from '@/content/site';
import { personJsonLd } from './json-ld';

describe('personJsonLd', () => {
  it('describes the person and lists only the profiles that are set', () => {
    const data = { ...site, email: 'yo@example.com', linkedin: null, github: 'https://github.com/x' };
    const json = personJsonLd(data, 'https://example.com');

    expect(json).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: data.name,
      url: 'https://example.com',
      jobTitle: data.role,
      email: 'mailto:yo@example.com',
      sameAs: ['https://github.com/x'],
    });
  });
});

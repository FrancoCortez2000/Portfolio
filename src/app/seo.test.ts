import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import robots from './robots';
import sitemap from './sitemap';

describe('sitemap and robots', () => {
  beforeEach(() => vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com'));
  afterEach(() => vi.unstubAllEnvs());

  it('lists the home page in the sitemap', () => {
    expect(sitemap()).toEqual([{ url: 'https://example.com/', changeFrequency: 'monthly', priority: 1 }]);
  });

  it('allows every crawler and points to the sitemap', () => {
    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: 'https://example.com/sitemap.xml',
    });
  });
});

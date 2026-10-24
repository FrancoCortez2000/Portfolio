import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSiteUrl } from './site-url';

describe('getSiteUrl', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('uses NEXT_PUBLIC_SITE_URL without trailing slash', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com/');
    expect(getSiteUrl()).toBe('https://example.com');
  });

  it('falls back to the Vercel production URL', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'portfolio.vercel.app');
    expect(getSiteUrl()).toBe('https://portfolio.vercel.app');
  });

  it('falls back to localhost', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', '');
    expect(getSiteUrl()).toBe('http://localhost:3000');
  });
});

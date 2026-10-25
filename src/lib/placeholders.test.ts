import { describe, expect, it } from 'vitest';
import { findPlaceholders } from './placeholders';

describe('findPlaceholders', () => {
  it('finds bracketed placeholders with their path', () =>
    expect(findPlaceholders({ site: { name: '[Tu nombre]' }, list: ['ok', '[Año]'] })).toEqual([
      'site.name: [Tu nombre]',
      'list[1]: [Año]',
    ]));

  it('ignores plain strings, numbers, booleans and null', () =>
    expect(findPlaceholders({ a: 'texto', b: 3, c: true, d: null, e: undefined, f: ['x'] })).toEqual([]));

  it('finds a placeholder inside a longer sentence', () =>
    expect(findPlaceholders({ bio: 'Hola, soy [Tu nombre] y diseño sitios.' })).toEqual([
      'bio: Hola, soy [Tu nombre] y diseño sitios.',
    ]));

  it('does not treat empty brackets as a placeholder', () => expect(findPlaceholders({ code: 'list[]' })).toEqual([]));
});

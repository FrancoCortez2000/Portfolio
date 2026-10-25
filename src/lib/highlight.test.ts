import { describe, expect, it } from 'vitest';
import { tokenize } from './highlight';

describe('tokenize', () => {
  it('separa palabras clave, cadenas y comentarios', () => {
    expect(tokenize("const a = 'x'; // nota")).toEqual([
      { kind: 'keyword', text: 'const' },
      { kind: 'plain', text: ' a = ' },
      { kind: 'string', text: "'x'" },
      { kind: 'plain', text: '; ' },
      { kind: 'comment', text: '// nota' },
    ]);
  });

  it('reconoce etiquetas JSX y sus cierres', () => {
    expect(tokenize('<Section id="inicio" />')).toEqual([
      { kind: 'tag', text: '<Section' },
      { kind: 'plain', text: ' id=' },
      { kind: 'string', text: '"inicio"' },
      { kind: 'plain', text: ' ' },
      { kind: 'tag', text: '/>' },
    ]);
  });

  it('no confunde una palabra clave dentro de otra palabra', () => {
    expect(tokenize('constante')).toEqual([{ kind: 'plain', text: 'constante' }]);
  });

  it('un comentario termina en el salto de línea', () => {
    expect(tokenize('// uno\nreturn')).toEqual([
      { kind: 'comment', text: '// uno' },
      { kind: 'plain', text: '\n' },
      { kind: 'keyword', text: 'return' },
    ]);
  });

  it('devuelve una lista vacía para un texto vacío', () => {
    expect(tokenize('')).toEqual([]);
  });
});

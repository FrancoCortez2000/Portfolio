export type Token = { kind: 'keyword' | 'string' | 'tag' | 'comment' | 'plain'; text: string };

// Un grupo por tipo, en este orden: comentario, cadena, etiqueta JSX, palabra clave.
// Lo que no coincide queda como texto plano.
const PATTERN =
  /(\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\\n]|\\.)*`)|(<\/?[A-Za-z][\w.-]*|\/>)|\b(import|export|from|default|function|return|const|let|type|async|await|if|else|null|true|false|new)\b/g;

const KINDS: Token['kind'][] = ['comment', 'string', 'tag', 'keyword'];

/** Resaltado mínimo para mostrar código decorativo (TS/TSX); no pretende ser un parser. */
export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;

  for (const match of code.matchAll(PATTERN)) {
    const start = match.index;
    if (start > last) tokens.push({ kind: 'plain', text: code.slice(last, start) });
    const group = match.slice(1).findIndex((value) => value !== undefined);
    tokens.push({ kind: KINDS[group], text: match[0] });
    last = start + match[0].length;
  }

  if (last < code.length) tokens.push({ kind: 'plain', text: code.slice(last) });
  return tokens;
}

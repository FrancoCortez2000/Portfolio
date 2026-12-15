import { expect, it } from 'vitest';
import { findPlaceholders } from '@/lib/placeholders';
import { about } from './about';
import { certifications, languages } from './education';
import { projects } from './projects';
import { site } from './site';

/*
 * Lista los marcadores entre corchetes que todavía falta reemplazar con contenido real.
 * Con `npm run check:content` (CHECK_CONTENT=1) falla si queda alguno; en `npm test` solo avisa.
 */
it('no quedan marcadores de contenido pendiente', () => {
  const pending = findPlaceholders({ site, projects, about, certifications, languages });

  if (process.env.CHECK_CONTENT === '1') {
    expect(pending).toEqual([]);
  } else if (pending.length > 0) {
    console.warn(`Contenido pendiente (${pending.length}):\n  ${pending.join('\n  ')}`);
  }
});

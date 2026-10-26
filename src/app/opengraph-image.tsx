import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const bricolage = await readFile(join(process.cwd(), 'src/assets/fonts/bricolage-grotesque-latin-700-normal.woff'));

// ImageResponse no lee las variables de globals.css: los colores repiten papel, tinta y tinta-suave.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 80,
          background: '#f2eee6',
          color: '#151412',
          fontFamily: 'Bricolage Grotesque',
        }}
      >
        <div style={{ fontSize: 128, lineHeight: 1, letterSpacing: '-0.04em' }}>{site.name}</div>
        <div style={{ marginTop: 32, fontSize: 44, color: '#575551', letterSpacing: '-0.01em' }}>
          Diseño y desarrollo de sitios web y aplicaciones.
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Bricolage Grotesque', data: bricolage, style: 'normal', weight: 700 }] },
  );
}

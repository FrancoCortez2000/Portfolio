import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

const bricolage = await readFile(join(process.cwd(), 'src/assets/fonts/bricolage-grotesque-latin-700-normal.woff'));

// La inicial en papel sobre tinta, con la fuente de los títulos.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#151412',
          color: '#f2eee6',
          fontFamily: 'Bricolage Grotesque',
          fontSize: 24,
        }}
      >
        F
      </div>
    ),
    { ...size, fonts: [{ name: 'Bricolage Grotesque', data: bricolage, style: 'normal', weight: 700 }] },
  );
}

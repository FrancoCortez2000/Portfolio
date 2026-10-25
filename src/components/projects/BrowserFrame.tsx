import Image, { type StaticImageData } from 'next/image';
import type { CSSProperties } from 'react';

type Props = { image: StaticImageData; alt: string; domain: string; sizes: string };

/**
 * Ventana de navegador mínima con la captura de página completa adentro.
 * En escritorio, al pasar el mouse por la lámina, la captura se recorre hasta el final
 * (ver .frame-shot en globals.css); la duración crece con el largo de la página.
 */
export function BrowserFrame({ image, alt, domain, sizes }: Props) {
  const seconds = Math.min(12, Math.max(3, (image.height / image.width) * 1.6));

  return (
    <div className="overflow-hidden rounded-xl border border-linea bg-white">
      <div className="flex h-9 items-center border-b border-linea bg-papel px-4">
        <span className="truncate font-mono text-[0.6875rem] text-tinta-suave">{domain}</span>
      </div>
      <div className="frame-viewport aspect-16/10 overflow-hidden">
        <Image
          src={image}
          alt={alt}
          sizes={sizes}
          className="frame-shot block h-auto w-full"
          style={{ '--scroll-duration': `${seconds.toFixed(1)}s` } as CSSProperties}
        />
      </div>
    </div>
  );
}

import Image, { type StaticImageData } from 'next/image';
import { cx } from '@/lib/cx';

type Props = { image: StaticImageData; alt: string; sizes: string; className?: string };

/** Teléfono simple: borde tinta redondeado alrededor de la captura móvil. */
export function PhoneFrame({ image, alt, sizes, className }: Props) {
  return (
    <div className={cx('overflow-hidden rounded-[1.75rem] border-[6px] border-tinta bg-tinta', className)}>
      <Image src={image} alt={alt} sizes={sizes} className="block h-auto w-full rounded-[1.3rem]" />
    </div>
  );
}

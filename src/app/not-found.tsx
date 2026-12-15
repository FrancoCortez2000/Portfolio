import { ButtonLink } from '@/components/ui/ButtonLink';

export default function NotFound() {
  return (
    <section className="flex min-h-[75svh] flex-col justify-center pt-(--header-h)">
      <div className="mx-auto w-full max-w-400 px-4 py-24 md:px-8 xl:px-12">
        <h1 className="font-display text-section font-semibold">Esta página no existe.</h1>
        <ButtonLink href="/" variant="solid" className="mt-10">
          Volver al inicio
        </ButtonLink>
      </div>
    </section>
  );
}

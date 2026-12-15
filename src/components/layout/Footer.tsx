import { cacheLife } from 'next/cache';
import { navItems, sectionHref, site } from '@/content/site';

// Con Cache Components, la fecha actual se resuelve en caché (en el build), no en cada render.
async function currentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();

  return (
    <footer className="bg-tinta text-papel [&_:focus-visible]:outline-azul-claro">
      <div className="mx-auto grid max-w-400 gap-10 border-t border-papel/15 px-4 py-12 md:grid-cols-12 md:px-8 xl:px-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold tracking-tight">
            {site.name}
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.14em] text-papel/70 uppercase">Diseño y desarrollo web</p>
        </div>

        <nav aria-label="Pie de página" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-3 font-mono text-xs tracking-[0.14em] uppercase">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={sectionHref(item.id)} className="transition-colors hover:text-azul-claro">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3 md:text-right">
          <a
            href={sectionHref('inicio')}
            className="font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:text-azul-claro"
          >
            Volver arriba ↑
          </a>
        </div>

        <p className="font-mono text-xs tracking-[0.14em] text-papel/70 uppercase md:col-span-12">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}

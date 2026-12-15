'use client';

import { useEffect, useState } from 'react';
import { navItems, sectionHref, site } from '@/content/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { MobileMenu } from './MobileMenu';

const sectionIds = navItems.map((item) => item.id);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="fixed inset-x-0 top-0 z-40 h-(--header-h) border-b border-linea transition-colors duration-300 ease-plano data-[scrolled=true]:bg-papel"
    >
      <div className="mx-auto flex h-full max-w-400 items-center justify-between gap-6 px-4 md:px-8 xl:px-12">
        <a href={sectionHref('inicio')} className="font-display text-xl font-semibold tracking-tight whitespace-nowrap md:text-2xl">
          {site.name}
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-10 font-mono text-sm tracking-[0.12em] whitespace-nowrap uppercase">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={sectionHref(item.id)}
                  aria-current={active === item.id ? 'location' : undefined}
                  className="relative py-2 transition-colors hover:text-azul aria-[current=location]:text-azul"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={sectionHref('contacto')}
            className="hidden rounded-full border border-tinta px-5 py-2.5 font-mono text-sm tracking-[0.12em] uppercase transition-colors hover:bg-tinta hover:text-papel lg:inline-flex"
          >
            Hablemos
          </a>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}

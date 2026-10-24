'use client';

import { useEffect, useState } from 'react';
import { RegistrationMark } from '@/components/ui/RegistrationMark';
import { navItems, site } from '@/content/site';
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
      className="fixed inset-x-0 top-0 z-40 h-(--header-h) border-b border-transparent transition-colors duration-300 ease-plano data-[scrolled=true]:border-linea data-[scrolled=true]:bg-papel"
    >
      <div className="mx-auto flex h-full max-w-360 items-center justify-between gap-6 px-4 md:px-8">
        <a href="#inicio" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <RegistrationMark />
          {site.name}
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8 font-mono text-xs tracking-[0.14em] uppercase">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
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
            href="#contacto"
            className="hidden border border-tinta px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:bg-tinta hover:text-papel md:inline-flex"
          >
            Hablemos
          </a>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}

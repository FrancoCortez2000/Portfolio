import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { site } from '@/content/site';
import { fontVariables } from '@/lib/fonts';
import { personJsonLd } from '@/lib/json-ld';
import { getSiteUrl } from '@/lib/site-url';
import 'lenis/dist/lenis.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: `${site.name} — ${site.role}`,
  description: site.description,
  openGraph: { type: 'website', locale: 'es_AR', siteName: site.name },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

// `<` escapado: el JSON va dentro de un <script> y no debe poder cerrarlo.
const jsonLd = JSON.stringify(personJsonLd(site, getSiteUrl())).replace(/</g, '\\u003c');

// Las entradas solo ocultan contenido con JavaScript y IntersectionObserver (clase `js`).
// Si a los 3 s ninguna entrada empezó a observar (el JS no cargó o falló), se quita la clase y todo se ve.
const markJs = `if ('IntersectionObserver' in window) {
  const root = document.documentElement;
  root.classList.add('js');
  setTimeout(() => { if (!('revealsLive' in root.dataset)) root.classList.remove('js'); }, 3000);
}`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es-AR" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: markJs }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      </head>
      <body className="bg-papel text-tinta antialiased">
        <SmoothScroll>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-60 focus:bg-tinta focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-[0.14em] focus:text-papel focus:uppercase"
          >
            Saltar al contenido
          </a>
          <Header />
          <main id="contenido" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

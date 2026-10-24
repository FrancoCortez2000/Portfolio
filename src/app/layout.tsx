import type { Metadata } from 'next';
import { fontVariables } from '@/lib/fonts';
import { getSiteUrl } from '@/lib/site-url';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: '[Tu nombre] — Diseño y desarrollo web',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es-AR" className={fontVariables} suppressHydrationWarning>
      <body className="bg-papel text-tinta antialiased">{children}</body>
    </html>
  );
}

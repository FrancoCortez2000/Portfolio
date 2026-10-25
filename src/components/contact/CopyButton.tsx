'use client';

import { useEffect, useRef, useState } from 'react';

type Notice = '' | 'Email copiado' | 'No se pudo copiar';

export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [notice, setNotice] = useState<Notice>('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setNotice('Email copiado');
    } catch {
      // Sin permiso o fuera de un contexto seguro (navigator.clipboard no existe).
      setNotice('No se pudo copiar');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(''), 2000);
  }

  return (
    <>
      <button type="button" onClick={copy} className={className}>
        {/* El texto visible cambia; el nombre accesible queda fijo y el aviso lo da la región de estado. */}
        <span aria-hidden="true">
          {notice === 'Email copiado' ? 'Copiado' : notice === 'No se pudo copiar' ? 'No se pudo' : 'Copiar'}
        </span>
        <span className="sr-only">Copiar email</span>
      </button>
      <span role="status" className="sr-only">
        {notice}
      </span>
    </>
  );
}

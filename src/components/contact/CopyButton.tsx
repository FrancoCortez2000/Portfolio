'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { value: string; label?: string };

export function CopyButton({ value, label = 'Copiar email' }: Props) {
  const [notice, setNotice] = useState('');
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
    <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        onClick={copy}
        className="border border-papel/60 px-4 py-2 text-sm font-medium transition-colors duration-300 ease-plano hover:border-azul-claro hover:text-azul-claro"
      >
        {label}
      </button>
      <span role="status" className="text-sm text-papel/70">
        {notice}
      </span>
    </span>
  );
}

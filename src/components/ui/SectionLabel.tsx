type Props = { index: string; children: string };

/** Rótulo de sección al estilo de un plano: «01 — PROYECTOS». */
export function SectionLabel({ index, children }: Props) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase">
      <span className="text-azul in-data-[tone=tinta]:text-azul-claro">{index}</span>
      <span aria-hidden="true">—</span>
      <span>{children}</span>
    </p>
  );
}

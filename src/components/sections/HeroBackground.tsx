/** Dos resplandores azules muy tenues que se desplazan despacio detrás del hero. */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="hero-background pointer-events-none absolute inset-0 overflow-hidden">
      <div data-hero-glow className="hero-glow hero-glow-a" />
      <div data-hero-glow className="hero-glow hero-glow-b" />
    </div>
  );
}

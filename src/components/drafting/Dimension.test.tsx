import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import { triggerResize } from '@/test/observers';
import { Dimension } from './Dimension';

function Harness(props: { kind: 'width' | 'font-size'; label?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  return (
    <>
      <h1 ref={ref} style={{ fontSize: '160px' }}>
        Título
      </h1>
      <Dimension targetRef={ref} {...props} />
    </>
  );
}

describe('Dimension', () => {
  it('muestra el ancho real del objetivo, redondeado', () => {
    render(<Harness kind="width" />);

    triggerResize(screen.getByRole('heading'), 1208.4);

    expect(screen.getByTestId('dimension-width')).toHaveTextContent('↔ 1208 PX');
  });

  it('muestra el cuerpo tipográfico computado del objetivo', () => {
    render(<Harness kind="font-size" label="H1" />);

    triggerResize(screen.getByRole('heading'), 1000);

    expect(screen.getByTestId('dimension-font-size')).toHaveTextContent('H1 · 160 PX');
  });

  it('queda oculta para los lectores de pantalla', () => {
    render(<Harness kind="width" />);

    expect(screen.getByTestId('dimension-width')).toHaveAttribute('aria-hidden', 'true');
  });
});

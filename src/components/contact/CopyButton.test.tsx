import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CopyButton } from './CopyButton';

const writeText = vi.fn();

function renderButton() {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  render(<CopyButton value="[tu@email.com]" />);
  return screen.getByRole('button', { name: 'Copiar email' });
}

describe('CopyButton', () => {
  afterEach(() => {
    vi.useRealTimers();
    writeText.mockReset();
  });

  it('copies the value and announces it', async () => {
    writeText.mockResolvedValue(undefined);
    fireEvent.click(renderButton());

    expect(await screen.findByRole('status')).toHaveTextContent('Email copiado');
    expect(writeText).toHaveBeenCalledWith('[tu@email.com]');
    expect(screen.getByRole('button')).toHaveTextContent('Copiado');
  });

  it('announces a failure when the clipboard rejects', async () => {
    writeText.mockRejectedValue(new Error('denied'));
    fireEvent.click(renderButton());

    await vi.waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('No se pudo copiar'));
  });

  it('clears the notice after 2 seconds', async () => {
    vi.useFakeTimers();
    writeText.mockResolvedValue(undefined);
    fireEvent.click(renderButton());
    await act(async () => {});
    expect(screen.getByRole('status')).toHaveTextContent('Email copiado');

    act(() => vi.advanceTimersByTime(1999));
    expect(screen.getByRole('status')).toHaveTextContent('Email copiado');
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole('status')).toHaveTextContent('');
  });
});

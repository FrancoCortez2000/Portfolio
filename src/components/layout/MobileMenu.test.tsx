import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { navItems } from '@/content/site';
import { MobileMenu } from './MobileMenu';

async function openMenu() {
  const user = userEvent.setup();
  render(<MobileMenu items={navItems} />);
  await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
  return user;
}

describe('MobileMenu', () => {
  it('opens a modal dialog and focuses the first link', async () => {
    await openMenu();
    const dialog = screen.getByRole('dialog', { name: 'Menú' });
    expect(dialog).toBeVisible();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('link', { name: 'Proyectos' })).toHaveFocus();
  });

  it('closes with Escape and returns focus to the toggle', async () => {
    const user = await openMenu();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveFocus();
  });

  it('closes with the close button and returns focus to the toggle', async () => {
    const user = await openMenu();
    await user.click(screen.getByRole('button', { name: 'Cerrar menú' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveFocus();
  });

  it('wraps focus from the last element to the first on Tab, and back on Shift+Tab', async () => {
    const user = await openMenu();
    screen.getByRole('link', { name: 'Contacto' }).focus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveFocus();
  });

  it('closes when a link is clicked', async () => {
    const user = await openMenu();
    await user.click(screen.getByRole('link', { name: 'Servicios' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('locks body scroll while open and releases it on close', async () => {
    const user = await openMenu();
    expect(document.body.style.overflow).toBe('hidden');
    await user.keyboard('{Escape}');
    expect(document.body.style.overflow).toBe('');
  });
});

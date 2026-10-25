import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ExternalLink } from './ExternalLink';

it('opens in a new tab safely and says so', () => {
  render(<ExternalLink href="https://a.com">Ver sitio</ExternalLink>);
  const link = screen.getByRole('link', { name: 'Ver sitio (se abre en una pestaña nueva)' });

  expect(link).toHaveAttribute('href', 'https://a.com');
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});

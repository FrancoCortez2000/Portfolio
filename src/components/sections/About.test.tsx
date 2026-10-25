import { render, screen, within } from '@testing-library/react';
import type { StaticImageData } from 'next/image';
import { describe, expect, it } from 'vitest';
import type { about } from '@/content/about';
import { About } from './About';

const photo: StaticImageData = { src: '/foto.jpg', width: 800, height: 1000 };

const data: typeof about = {
  bio: ['Primer párrafo.', 'Segundo párrafo.'],
  photo: null,
  skills: [
    { name: 'Desarrollo Frontend', items: ['HTML', 'CSS'] },
    { name: 'Desarrollo Backend', items: ['Supabase'] },
    { name: 'Herramientas y DevOps', items: ['Vercel', 'CI/CD (GitHub Actions)'] },
  ],
};

describe('About', () => {
  it('renders every skill group with its items', () => {
    render(<About data={data} name="Ana" />);

    for (const group of data.skills) {
      expect(screen.getByRole('heading', { level: 3, name: group.name })).toBeInTheDocument();
      const list = screen.getByRole('list', { name: group.name });
      expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual(group.items);
    }
  });

  it('renders every bio paragraph', () => {
    render(<About data={data} name="Ana" />);

    expect(screen.getByText('Primer párrafo.')).toBeInTheDocument();
    expect(screen.getByText('Segundo párrafo.')).toBeInTheDocument();
  });

  it('renders no image when photo is null', () => {
    render(<About data={data} name="Ana" />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders the photo with an alt naming the person', () => {
    render(<About data={{ ...data, photo }} name="Ana" />);

    expect(screen.getByRole('img', { name: 'Foto de Ana' })).toBeInTheDocument();
  });
});

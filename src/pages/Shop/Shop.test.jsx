import { render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import Shop from './Shop';
import { CartProvider } from '../../context/CartContext';

afterEach(() => vi.unstubAllGlobals());

test('shows loading, then products', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: async () => [{ id: 1, title: 'Backpack', price: 109.95, image: 'x.jpg' }],
  }));
  render(<Shop />, { wrapper: CartProvider });

  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
});

test('shows an error when the request fails', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
  render(<Shop />, { wrapper: CartProvider });

  expect(await screen.findByRole('alert')).toHaveTextContent('500');
});
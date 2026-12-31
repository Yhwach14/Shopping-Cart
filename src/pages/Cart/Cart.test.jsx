import { useEffect, useRef } from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { CartProvider, useCart } from '../../context/CartContext'
import Cart from './Cart'
import Navbar from '../../components/Navbar/Navbar'

const backpack = { id: 1, title: 'Backpack', image: 'b.jpg', price: 100 }
const shirt = { id: 2, title: 'Shirt', image: 's.jpg', price: 20 }

// Seeds the cart before rendering the Cart page
function Seeder({ items }) {
  const { addItem } = useCart()
  const seeded = useRef(false)
  useEffect(() => {
    if (seeded.current) return
    seeded.current = true
    items.forEach(([product, qty]) => addItem(product, qty))
  }, [items, addItem])
  return null
}

// Small helper that mounts Navbar + Seeder + Cart inside one provider
function renderCart(items) {
  return render(
    <MemoryRouter>
      <CartProvider>
        <Navbar />
        <Seeder items={items} />
        <Cart />
      </CartProvider>
    </MemoryRouter>
  )
}

describe('Cart page', () => {
  it('shows the empty state with a link to the shop', () => {
    renderCart([])

    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument()
    const link = screen.getByRole('link', { name: /go to the shop/i })
    expect(link).toHaveAttribute('href', '/shop')
  })

  it('lists each item with image, title, unit price, quantity and subtotal', () => {
    renderCart([[backpack, 2], [shirt, 3]])

    const backpackRow = screen.getByText('Backpack').closest('li')
    expect(within(backpackRow).getByAltText('Backpack')).toBeInTheDocument()
    expect(within(backpackRow).getByText(/\$100\.00 each/)).toBeInTheDocument()
    expect(within(backpackRow).getByLabelText('Quantity')).toHaveValue('2')
    expect(within(backpackRow).getByTestId('subtotal-1')).toHaveTextContent('$200.00')

    const shirtRow = screen.getByText('Shirt').closest('li')
    expect(within(shirtRow).getByTestId('subtotal-2')).toHaveTextContent('$60.00')

    // Total: 200 + 60 = 260
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$260.00')
    expect(screen.getByTestId('cart-count')).toHaveTextContent('5')
  })

  it('updates subtotal, total and navbar count when a quantity changes', async () => {
    const user = userEvent.setup()
    renderCart([[backpack, 2], [shirt, 3]])

    const backpackRow = screen.getByText('Backpack').closest('li')
    await user.click(within(backpackRow).getByLabelText('Increase quantity'))

    // Backpack qty 2 → 3, subtotal 200 → 300, total 260 → 360, count 5 → 6
    expect(within(backpackRow).getByTestId('subtotal-1')).toHaveTextContent('$300.00')
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$360.00')
    expect(screen.getByTestId('cart-count')).toHaveTextContent('6')
  })

  it('removes an item, recomputes the total and count, and keeps the rest', async () => {
    const user = userEvent.setup()
    renderCart([[backpack, 2], [shirt, 3]])

    await user.click(screen.getByRole('button', { name: /remove backpack/i }))

    expect(screen.queryByText('Backpack')).not.toBeInTheDocument()
    expect(screen.getByText('Shirt')).toBeInTheDocument()
    // Only shirt remains: 20 × 3 = 60, count 3
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$60.00')
    expect(screen.getByTestId('cart-count')).toHaveTextContent('3')
  })

  it('falls back to the empty state after removing the last item', async () => {
    const user = userEvent.setup()
    renderCart([[backpack, 1]])

    await user.click(screen.getByRole('button', { name: /remove backpack/i }))

    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument()
    // Navbar badge disappears at zero
    expect(screen.queryByTestId('cart-count')).not.toBeInTheDocument()
  })
})
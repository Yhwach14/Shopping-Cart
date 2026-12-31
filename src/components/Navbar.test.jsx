import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { CartProvider } from '../../context/CartContext'
import Navbar from './Navbar'
import ProductCard from '../ProductCard/ProductCard'

const product = {
  id: 1,
  title: 'Backpack',
  image: 'backpack.jpg',
  price: 109.95,
}

function renderWithCart(ui) {
  return render(
    <MemoryRouter>
      <CartProvider>{ui}</CartProvider>
    </MemoryRouter>
  )
}

const plus = () => screen.getByLabelText('Increase quantity')
const addBtn = () => screen.getByRole('button', { name: /add to cart/i })

describe('Navbar cart count', () => {
  it('is hidden when the cart is empty', () => {
    renderWithCart(<Navbar />)

    expect(screen.queryByTestId('cart-count')).not.toBeInTheDocument()
  })

  it('shows 5 after adding 2 then 3 of the same product', async () => {
    const user = userEvent.setup()
    renderWithCart(
      <>
        <Navbar />
        <ProductCard product={product} />
      </>
    )

    // Add 2
    await user.click(plus())
    await user.click(addBtn())
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2')

    // Add 3 (quantity was reset to 1 after the first add)
    await user.click(plus())
    await user.click(plus())
    await user.click(addBtn())
    expect(screen.getByTestId('cart-count')).toHaveTextContent('5')
  })
})
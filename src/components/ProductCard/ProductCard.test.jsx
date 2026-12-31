import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const mocks = vi.hoisted(() => ({ addItem: vi.fn() }))

vi.mock('../../context/CartContext', () => ({
  useCart: () => ({ addItem: mocks.addItem, count: 0 }),
}))

import ProductCard from './ProductCard'

const product = {
  id: 1,
  title: 'Backpack',
  image: 'backpack.jpg',
  price: 109.95,
}

const plus = () => screen.getByLabelText('Increase quantity')
const addBtn = () => screen.getByRole('button', { name: /add to cart/i })

describe('ProductCard', () => {
  beforeEach(() => {
    mocks.addItem.mockClear()
  })

  it('calls addItem with the product and the chosen quantity', async () => {
    const user = userEvent.setup()
    render(<ProductCard product={product} />)

    await user.click(plus()) // 1 → 2
    await user.click(plus()) // 2 → 3
    await user.click(addBtn())

    expect(mocks.addItem).toHaveBeenCalledTimes(1)
    expect(mocks.addItem).toHaveBeenCalledWith(product, 3)
  })

  it('resets the quantity to 1 after adding', async () => {
    const user = userEvent.setup()
    render(<ProductCard product={product} />)

    await user.click(plus()) // 1 → 2
    await user.click(addBtn())

    expect(screen.getByLabelText('Quantity')).toHaveValue('1')
  })
})
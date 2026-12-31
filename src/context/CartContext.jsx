import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import {
  addToCart,
  updateQuantity,
  removeItem,
  totalUnits,
  cartTotal,
} from '../utils/cart'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const addItem = useCallback(
    (product, quantity) => setCart((prev) => addToCart(prev, product, quantity)),
    []
  )
  const setQuantity = useCallback(
    (productId, quantity) =>
      setCart((prev) => updateQuantity(prev, productId, quantity)),
    []
  )
  const remove = useCallback(
    (productId) => setCart((prev) => removeItem(prev, productId)),
    []
  )

  const value = useMemo(
    () => ({
      cart,
      addItem,
      setQuantity,
      remove,
      count: totalUnits(cart),
      total: cartTotal(cart),
    }),
    [cart, addItem, setQuantity, remove]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
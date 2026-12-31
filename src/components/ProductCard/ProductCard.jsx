import { useState } from 'react'
import QuantityInput from '../QuantityInput/QuantityInput'
import { useCart } from '../../context/CartContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  function handleAdd() {
    addItem(product, quantity)
    setQuantity(1) 
  }

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} width="200" height="200" />
      <h3>{product.title}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <QuantityInput value={quantity} onChange={setQuantity} />
      <button type="button" onClick={handleAdd}>
        Add to cart
      </button>
    </article>
  )
}
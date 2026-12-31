import QuantityInput from '../QuantityInput/QuantityInput'
import { useCart } from '../../context/CartContext'

export default function CartItem({ item }) {
  const { setQuantity, remove } = useCart()
  const subtotal = item.price * item.quantity

  return (
    <li className="cart-item">
      <img src={item.image} alt={item.title} width="80" height="80" />
      <div>
        <h3>{item.title}</h3>
        <p className="unit-price">${item.price.toFixed(2)} each</p>
      </div>

      <QuantityInput
        value={item.quantity}
        onChange={(q) => setQuantity(item.id, q)}
      />

      <p className="subtotal" data-testid={`subtotal-${item.id}`}>
        ${subtotal.toFixed(2)}
      </p>

      <button
        type="button"
        onClick={() => remove(item.id)}
        aria-label={`Remove ${item.title}`}
      >
        Remove
      </button>
    </li>
  )
}
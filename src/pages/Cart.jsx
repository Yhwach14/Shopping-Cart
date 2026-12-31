import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import CartItem from '../../components/CartItem/CartItem'

export default function Cart() {
  const { cart, total } = useCart()

  if (cart.length === 0) {
    return (
      <section>
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/shop">Go to the shop</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>Your cart</h1>

      <ul>
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>

      <p className="cart-total" data-testid="cart-total">
        Total: ${total.toFixed(2)}
      </p>
    </section>
  )
}
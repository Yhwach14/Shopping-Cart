import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

function Navbar() {
  const { count } = useCart()

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/shop">Shop</Link>
      <Link to="/cart">
        Cart
        {count > 0 && <span data-testid="cart-count"> ({count})</span>}
      </Link>
    </nav>
  )
}
export default Navbar;
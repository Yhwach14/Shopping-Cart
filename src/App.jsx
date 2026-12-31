import { Outlet } from 'react-router';
import Navbar from './components/Navbar/Navbar.jsx';
import { CartProvider } from './context/CartContext'

const App = () => {
  return (
    <div>
      <CartProvider>
      <Navbar />
      <main>
        <Outlet />
      </main>
      </CartProvider>
    </div>
  );
};

export default App;
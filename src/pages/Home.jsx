import {Link} from 'react-router-dom';

const Home = () => (
    <div>
        <h1>Welcome to the Shopping Cart App!</h1>
        <p>This is the home page of the application.</p>
        <Link to="/shop">View Products</Link>
    </div>
);

export default Home;
// src/Home.jsx

import { Link } from "react-router-dom";

const Home = () => {
    return (
            <div className="home">
                <h1>Welcome to Our Store!</h1>
                <p>Discover amazing products at great prices.</p>
                    <Link to="/shop">
                        <button className="shop-button">
                            Start Shopping
                        </button>
                    </Link>
            </div>
    )
}

export default Home;
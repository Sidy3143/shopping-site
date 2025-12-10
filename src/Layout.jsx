// Layout.jsx
import { Link, Outlet, useLocation } from "react-router";


const Layout = ({cartItems}) => {
    const location = useLocation();

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <>
            <div className="header">
                <h2>Shopping Site</h2>
                <nav>
                    <ul>
                        <li>
                            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                        </li>
                        <li>
                            <Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>Shop</Link>
                        </li>
                        <li>
                            <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''} style={{position: 'relative'}}> Cart { (
                                <span className="index">
                                    {totalItems}
                                </span>
                                )}  
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
            <Outlet /> 
        </>
    );
};

export default Layout;
import { createBrowserRouter, RouterProvider } from "react-router";
import { useState } from "react";
import Home from "./Home";
import Shop from "./Shop";
import Cart from "./Cart";
import Layout from "./Layout";

const App = () => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
        setCartItems((prev) => {
            const cartItem = prev.find(el => el.item.id === item.id);

            if (cartItem){
                return prev.map(el => el.item.id === item.id ? {...el, quantity: el.quantity+1} : el)
            } else {
                return [...prev, {item, quantity: 1}]
            }
        })
    }

    const removeFromCart = (item) => {
        setCartItems((prev) => {
            return prev.filter(el => el.item.id !== item.id)
        })
    }

    const handleIncrement = (item) => {
        setCartItems((prev) => {
            return prev.map(el => el.item.id === item.id ? {...el, quantity: el.quantity+1} : el)
        })
    }

    const handleDecrement = (item) => {
        setCartItems((prev) => {
            return prev.map(el => el.item.id === item.id ? {...el, quantity: el.quantity-1} : el)
        })
    }

    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout cartItems={cartItems}/>,
            children: [
                {
                    index: true, 
                    element: <Home />,
                },
                {
                    path: "/shop",
                    element: <Shop addToCart={addToCart}/>,
                },
                {
                    path: "/cart",
                    element: <Cart 
                                cartItems={cartItems} 
                                removeFromCart={removeFromCart} 
                                handleIncrement={handleIncrement}
                                handleDecrement={handleDecrement}    
                            />,
                }
            ]
        }
    ]);

    return <RouterProvider router={router} />;
}

export default App;
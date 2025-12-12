import { useEffect, useState } from "react";

const Shop = ({addToCart}) => {
    const [items, setItems] = useState([]);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        async function fetchCards() {
            const ids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

            const items = await Promise.all(ids.map(async id => {
                try {
                    const res = await fetch(`https://fakestoreapi.com/products/${id}`)
                    if (res.status >= 400) throw Error("server error");
                    const item = await res.json();

                    return {
                        id: id,
                        title: item.title,
                        price: item.price,
                        image: item.image,
                    }
                }   catch(error) {
                    setError(error);
                }                  
            }))
            setItems(items.filter(Boolean));
        }

        fetchCards();
        
    }, [])
    
    if (error) return <p>Network error</p>

    return (
        <>
            <h2>Shopping Page</h2>
            <div className="shopping-items">
                {items.map(item => (
                    <div className="item-container">
                        <img src={item.image} alt="Item" className="item-image"></img>
                        <div>
                            <p className="item-title">{item.title}</p>
                            <p className="item-price">${item.price}</p>
                            <button onClick={() => addToCart(item)}> Add To Cart </button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Shop;
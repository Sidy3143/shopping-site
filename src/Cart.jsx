const Cart = ({cartItems, removeFromCart, handleIncrement, handleDecrement}) => {
    return (
        <>
            <h2>Cart Items</h2>
            <div className="cart-items">
                {cartItems.map(obj => (
                    <div key={obj.item.id} className="cart-item">
                        <h4>{obj.item.title}</h4>
                        <p>Price per item: ${obj.item.price}</p>
                        <p>Total: ${obj.item.price * obj.quantity}</p>
                        <p>Quantity: {obj.quantity}</p>
                        <button onClick={() => handleIncrement(obj.item)}>+</button>
                        <button onClick={() => handleDecrement(obj.item)}>-</button>
                        <button onClick={()=> removeFromCart(obj.item)}>Delete</button>
                    </div>
                )
                )}
            </div>
        </>
    )
}

export default Cart;
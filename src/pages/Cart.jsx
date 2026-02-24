import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();
  const navigate = useNavigate();

  // Total price calculation
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Total quantity calculation (important)
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Empty cart UI
  if (cart.length === 0) {
    return (
      <div className="empty-cart-container">
        <h2>Your Cart is Empty 🛒</h2>
        <button onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      
      {/* LEFT SIDE - CART ITEMS */}
      <div className="cart-items">
        <h2>Shopping Cart</h2>

        {cart.map((item) => (
          <div key={item.id} className="cart-card">
            <img src={item.image} alt={item.name} />

            <div className="cart-info">
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>

              <div className="qty-box">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>
            </div>

            <div className="cart-right">
              <h4>₹{item.price * item.quantity}</h4>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE - ORDER SUMMARY */}
      <div className="cart-summary">
        <h3>Order Summary</h3>

        <p>Total Items: {totalItems}</p>
        <p>Subtotal:</p>
        <h2>₹{totalPrice}</h2>

        <button
          className="checkout-btn"
          onClick={() =>
            navigate("/payment", {
              state: { total: totalPrice },
            })
          }
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
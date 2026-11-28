import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BackButton from "../components/BackButton";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, total, placeOrder } = useCart();
  const [address, setAddress] = useState("Home");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [note, setNote] = useState("");

  const handlePlaceOrder = () => {
    const order = placeOrder(paymentMethod, `${address} - ${note || "No instructions"}`);
    if (order) {
      navigate(`/orders/${order.id}`);
    }
  };

  return (
    <section className="checkout-page">
      <BackButton label="Back to cart" fallback="/cart" />
      <div className="checkout-grid">
        <div className="checkout-panel">
          <h2>Checkout</h2>

          <div className="checkout-card">
            <h3>Delivery Address</h3>
            <label><input type="radio" checked={address === "Home"} onChange={() => setAddress("Home")} /> Home</label>
            <label><input type="radio" checked={address === "Hostel"} onChange={() => setAddress("Hostel")} /> Hostel</label>
            <label><input type="radio" checked={address === "Office"} onChange={() => setAddress("Office")} /> Office</label>
          </div>

          <div className="checkout-card">
            <h3>Delivery Instructions</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Door code, landmark, or special instructions..."
            />
          </div>

          <div className="checkout-card">
            <h3>Payment Method</h3>
            <label><input type="radio" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} /> UPI</label>
            <label><input type="radio" checked={paymentMethod === "Card"} onChange={() => setPaymentMethod("Card")} /> Card</label>
            <label><input type="radio" checked={paymentMethod === "Cash on Delivery"} onChange={() => setPaymentMethod("Cash on Delivery")} /> Cash on Delivery</label>
          </div>
        </div>

        <aside className="checkout-summary">
          <h3>Summary</h3>
          {cartItems.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>
          <button type="button" className="checkout-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </aside>
      </div>
    </section>
  );
}

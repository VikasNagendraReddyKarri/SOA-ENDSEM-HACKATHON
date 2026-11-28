import { ArrowRight, BadgePercent, TicketPercent } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import { coupons } from "../data/dishes";
import BackButton from "../components/BackButton";

export default function Cart() {
  const navigate = useNavigate();
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    gst,
    total,
    coupon,
    setCoupon,
    discount,
    placeOrder,
  } = useCart();
  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  const applyCoupon = () => {
    const match = coupons.find((item) => item.code === couponInput.toUpperCase());

    if (!match) {
      setCouponMessage("✕ Invalid coupon");
      setCoupon(null);
      return;
    }

    setCoupon(match);
    setCouponMessage("✓ Coupon applied");
  };

  const handleCheckout = () => {
    const order = placeOrder("UPI", "Home");
    if (order) {
      navigate(`/orders/${order.id}`);
    }
  };

  if (!cartItems.length) {
    return (
      <section className="page-empty cart-empty">
        <h2>Your cart is empty</h2>
        <p>Add dishes from your favourite restaurant to begin.</p>
        <Link to="/restaurants" className="primary-btn">
          Explore Restaurants
          <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <BackButton label="Back" />
      <div className="cart-grid">
        <div className="cart-items-panel">
          <h2>Your Cart</h2>

          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrement={(id) => updateQuantity(id, 1)}
              onDecrement={(id) => updateQuantity(id, -1)}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Item total</span>
            <strong>₹{subtotal}</strong>
          </div>
          <div className="summary-row">
            <span>Delivery fee</span>
            <strong>₹{deliveryFee}</strong>
          </div>
          <div className="summary-row">
            <span>GST</span>
            <strong>₹{gst}</strong>
          </div>
          {coupon && (
            <div className="summary-row discount-row">
              <span>Discount</span>
              <strong>-₹{discount}</strong>
            </div>
          )}

          <div className="coupon-box">
            <div className="coupon-input-row">
              <TicketPercent size={16} />
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="QUICK50"
              />
            </div>
            <button type="button" onClick={applyCoupon} className="coupon-btn">
              APPLY
            </button>
          </div>

          {couponMessage && <p className="coupon-message">{couponMessage}</p>}

          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>

          <button type="button" className="clear-cart-btn" onClick={clearCart}>
            Empty Cart
          </button>

          <button type="button" className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
            <ArrowRight size={16} />
          </button>
        </aside>
      </div>
    </section>
  );
}

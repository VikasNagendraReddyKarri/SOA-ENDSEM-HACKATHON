import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BackButton from "../components/BackButton";

export default function Orders() {
  const { orders, cancelOrder } = useCart();

  if (!orders.length) {
    return (
      <section className="page-empty">
        <BackButton label="Back" />
        <h2>No orders yet</h2>
        <p>Your order history will appear here once you place an order.</p>
        <Link to="/restaurants" className="primary-btn">Browse restaurants</Link>
      </section>
    );
  }

  return (
    <section className="orders-page">
      <BackButton label="Back" />
      <h2>My Orders</h2>

      <div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-header">
              <div>
                <p>QuickBite Order</p>
                <h3>{order.id}</h3>
              </div>
              <span className={`status-${order.status.toLowerCase().replace(/\s+/g, "-")}`}>
                {order.status}
              </span>
            </div>

            <div className="order-items">
              {order.items.map((item, index) => (
                <p key={`${order.id}-${index}`}>
                  {item.quantity} × {item.name}
                </p>
              ))}
            </div>

            <div className="order-footer">
              <strong>₹{order.total}</strong>
              <div className="order-actions">
                <Link to={`/orders/${order.id}`} className="view-menu-btn">
                  Track Order
                </Link>
                {order.status !== "Delivered" && order.status !== "Cancelled" && (
                  <button type="button" className="cancel-order-btn" onClick={() => cancelOrder(order.id)}>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

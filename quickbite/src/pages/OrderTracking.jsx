import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BackButton from "../components/BackButton";

export default function OrderTracking() {
  const { id } = useParams();
  const { orders } = useCart();
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return <div className="page-empty">Order not found.</div>;
  }

  const steps = [
    "Order Placed",
    "Restaurant Accepted",
    "Food Preparing",
    "Ready for Pickup",
    "Out for Delivery",
    "Delivered"
  ];

  const currentIndex = Math.max(
    0,
    steps.indexOf(order.status) >= 0 ? steps.indexOf(order.status) : 0
  );

  if (order.status === "Cancelled") {
    return (
      <section className="tracking-page">
        <BackButton label="Back to orders" fallback="/orders" />
        <h2>QuickBite Order #{id}</h2>
        <div className="tracking-list">
          <div className="tracking-step done">
            <span className="dot" />
            <div>
              <strong>Order Cancelled</strong>
              <p>This order was cancelled by the customer.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="tracking-page">
      <BackButton label="Back to orders" fallback="/orders" />
      <h2>QuickBite Order #{id}</h2>
      <div className="tracking-list">
        {steps.map((step, index) => (
          <div key={step} className={`tracking-step ${index <= currentIndex ? "done" : ""}`}>
            <span className="dot" />
            <div>
              <strong>{index <= currentIndex ? "✓" : "○"} {step}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

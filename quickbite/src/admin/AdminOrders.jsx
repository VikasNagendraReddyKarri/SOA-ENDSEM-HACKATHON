import BackButton from "../components/BackButton";

export default function AdminOrders() {
  return (
    <section className="admin-page">
      <BackButton label="Back" fallback="/admin" />
      <h2>Incoming Orders</h2>
      <div className="admin-order-card">
        <div className="order-header">
          <div>
            <p>Order #QB1058</p>
            <h3>2 × Chicken Biryani</h3>
          </div>
          <span className="status-pending">PENDING</span>
        </div>
        <div className="admin-order-actions">
          <button type="button" className="accept-btn">ACCEPT</button>
          <button type="button" className="reject-btn">REJECT</button>
        </div>
      </div>
    </section>
  );
}

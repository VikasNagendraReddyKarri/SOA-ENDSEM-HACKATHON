import BackButton from "../components/BackButton";

export default function AdminDashboard() {
  return (
    <section className="admin-page">
      <BackButton label="Back" fallback="/" />
      <h2>Restaurant Dashboard</h2>
      <div className="admin-grid">
        <div className="admin-stat"><strong>24</strong><span>Today&apos;s Orders</span></div>
        <div className="admin-stat"><strong>₹12,450</strong><span>Revenue</span></div>
        <div className="admin-stat"><strong>5</strong><span>Pending Orders</span></div>
      </div>
    </section>
  );
}

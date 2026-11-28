import BackButton from "../components/BackButton";

export default function AdminAnalytics() {
  return (
    <section className="admin-page">
      <BackButton label="Back" fallback="/admin" />
      <h2>Analytics</h2>
      <div className="admin-grid">
        <div className="admin-stat"><strong>1,240</strong><span>Total Orders</span></div>
        <div className="admin-stat"><strong>₹57K</strong><span>Monthly Revenue</span></div>
        <div className="admin-stat"><strong>4.6</strong><span>Average Rating</span></div>
      </div>
    </section>
  );
}

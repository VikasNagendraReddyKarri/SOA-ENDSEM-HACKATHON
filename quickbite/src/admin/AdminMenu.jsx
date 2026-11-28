import BackButton from "../components/BackButton";

export default function AdminMenu() {
  return (
    <section className="admin-page">
      <BackButton label="Back" fallback="/admin" />
      <h2>Menu Management</h2>
      <button type="button" className="add-food-btn">+ Add Food</button>
      <div className="admin-menu-list">
        <div className="admin-menu-item">
          <span>Chicken Biryani</span>
          <strong>₹220</strong>
          <div>
            <button type="button">Edit</button>
            <button type="button" className="reject-btn">Delete</button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BackButton from "../components/BackButton";

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("personal");
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || ""
  });

  useEffect(() => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || ""
    });
  }, [user]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleSave = () => {
    updateProfile(form);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <section className="profile-page">
      <BackButton label="Back" />
      <h2>Profile</h2>
      <div className="profile-card">
        <div className="avatar large">V</div>
        <div>
          <h3>{user?.name || "Guest User"}</h3>
          <p>{user?.email}</p>
          <p>{user?.phone}</p>
        </div>
      </div>

      <div className="profile-details">
        <div className="profile-tabs">
          <button type="button" className={tab === "personal" ? "active" : ""} onClick={() => setTab("personal")}>Personal information</button>
          <button type="button" className={tab === "addresses" ? "active" : ""} onClick={() => setTab("addresses")}>Addresses</button>
          <button type="button" className={tab === "payments" ? "active" : ""} onClick={() => setTab("payments")}>Payments</button>
        </div>

        {tab === "personal" && (
          <div className="profile-form">
            <label>
              Name
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Email
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>
              Phone
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <button type="button" className="checkout-btn" onClick={handleSave}>Save Changes</button>
          </div>
        )}

        {tab === "addresses" && (
          <div className="profile-form">
            <div className="address-item">
              <strong>Home</strong>
              <p>15A, MG Road, Tadepalligudem</p>
            </div>
            <div className="address-item">
              <strong>Office</strong>
              <p>6th Floor, Business Hub, Vijayawada</p>
            </div>
          </div>
        )}

        {tab === "payments" && (
          <div className="profile-form">
            <div className="address-item">
              <strong>UPI</strong>
              <p>vikas@upi</p>
            </div>
            <div className="address-item">
              <strong>Card</strong>
              <p>Visa ending in 9081</p>
            </div>
          </div>
        )}

        <button type="button" className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </section>
  );
}

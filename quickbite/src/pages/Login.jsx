import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BackButton from "../components/BackButton";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(form.email, form.password)) {
      navigate("/");
    }
  };

  return (
    <section className="auth-page">
      <BackButton label="Back" />
      <form onSubmit={handleSubmit} className="auth-card">
        <h2>Login</h2>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
        />
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Password"
        />
        <button type="submit" className="checkout-btn">LOGIN</button>
        <p>
          New here? <Link to="/register">Create account</Link>
        </p>
      </form>
    </section>
  );
}

import {
  ArrowRight,
  ClipboardList,
  Crown,
  CircleHelp,
  Heart,
  Home,
  Store,
  Tag,
  Wallet,
  X,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/restaurants", label: "Restaurants", icon: Store },
  { to: "/offers", label: "Offers", icon: Tag },
  { to: "/orders", label: "My Orders", icon: ClipboardList },
  { to: "/favourites", label: "Favourites", icon: Heart },
  { to: "/plus", label: "QuickBite Plus", icon: Crown },
  { to: "/profile", label: "Profile", icon: Wallet },
  { to: "/help", label: "Help & Support", icon: CircleHelp },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  return (
    <>
      {sidebarOpen && (
        <div className="overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="logo-area">
          <div className="logo-icon">🍴</div>

          <div>
            <h1>
              Quick<span>Bite</span>
            </h1>
            <p>Good Food. Happier You.</p>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
            type="button"
          >
            <X size={22} />
          </button>
        </div>

        <nav>
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
              end={to === "/"}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="plus-card">
          <div className="crown">👑</div>
          <h3>QuickBite Plus</h3>
          <p>FREE delivery, exclusive offers and more!</p>

          <button type="button" onClick={() => { setSidebarOpen(false); navigate("/plus"); }}>
            Try Now <ArrowRight size={16} />
          </button>
        </div>

        <div className="sidebar-footer">
          <strong>QuickBite</strong>
          <small>Food delivery platform</small>
        </div>
      </aside>
    </>
  );
}

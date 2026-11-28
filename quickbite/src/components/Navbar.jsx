import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { restaurants } from "../data/restaurants";
import { dishes } from "../data/dishes";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const locations = ["Tadepalligudem", "Vijayawada", "Rajahmundry", "Guntur", "Visakhapatnam"];

export default function Navbar({ onMenuClick, sidebarOpen, userName = "Hi, User" }) {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedLocation, setSelectedLocation] = useState(() => {
    return localStorage.getItem("quickbite-location") || "Tadepalligudem";
  });
  const [showLocations, setShowLocations] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("quickbite-location", selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    setShowProfile(false);
  }, [location.pathname]);

  const displayName = user?.name ? `Hi, ${user.name.split(" ")[0]}` : userName;

  const searchResults = search.trim()
    ? [
        ...restaurants
          .filter((restaurant) =>
            `${restaurant.name} ${restaurant.category}`
              .toLowerCase()
              .includes(search.trim().toLowerCase())
          )
          .slice(0, 3)
          .map((restaurant) => ({
            label: restaurant.name,
            detail: "Restaurant",
            path: `/restaurants/${restaurant.id}`
          })),
        ...dishes
          .filter((dish) => dish.name.toLowerCase().includes(search.trim().toLowerCase()))
          .slice(0, 3)
          .map((dish) => ({
            label: dish.name,
            detail: "Dish",
            path: "/restaurants"
          }))
      ]
    : [];

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (query) navigate(`/restaurants?search=${encodeURIComponent(query)}`);
  };

  return (
    <header className="header">
      <button
        className="mobile-menu"
        onClick={onMenuClick}
        type="button"
        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
      >
        {sidebarOpen ? <X /> : <Menu />}
      </button>

      <div className="location-picker">
        <MapPin size={20} />
        <button
          type="button"
          className="location-button"
          onClick={() => setShowLocations((current) => !current)}
        >
          <div>
            <small>Deliver to</small>
            <strong>{selectedLocation}</strong>
          </div>
          <ChevronDown size={17} />
        </button>

        {showLocations && (
          <div className="location-menu">
            {locations.map((location) => (
              <button
                key={location}
                type="button"
                className={selectedLocation === location ? "active-location" : ""}
                onClick={() => {
                  setSelectedLocation(location);
                  setShowLocations(false);
                }}
              >
                {location}
              </button>
            ))}
          </div>
        )}
      </div>

      <form className="search-box search-form" onSubmit={submitSearch}>
        <Search size={20} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search restaurants, cuisines or dishes..."
          aria-label="Search restaurants, cuisines or dishes"
        />
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((result) => (
              <button
                type="button"
                key={`${result.detail}-${result.label}`}
                onClick={() => {
                  navigate(result.path + (result.path === "/restaurants" ? `?search=${encodeURIComponent(search)}` : ""));
                  setSearch("");
                }}
              >
                <strong>{result.label}</strong>
                <small>{result.detail}</small>
              </button>
            ))}
          </div>
        )}
      </form>

      <Link to="/favourites" className="header-btn" type="button">
        <Heart size={20} />
        <span>Favourites</span>
      </Link>

      <Link to="/cart" className="cart-btn" type="button">
        <ShoppingCart size={21} />
        {cartCount > 0 && <b>{cartCount}</b>}
        <span>Cart</span>
      </Link>

      <div className="profile-wrapper">
        <button
          type="button"
          className="profile profile-button"
          onClick={() => setShowProfile((current) => !current)}
          aria-expanded={showProfile}
        >
          <div className="avatar">{user?.name?.charAt(0) || "V"}</div>
          <span>{displayName}</span>
          <ChevronDown size={16} />
        </button>
        {showProfile && (
          <div className="profile-menu">
            <Link to="/profile">Profile</Link>
            <Link to="/orders">My Orders</Link>
            <button type="button" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
          </div>
        )}
      </div>
    </header>
  );
}

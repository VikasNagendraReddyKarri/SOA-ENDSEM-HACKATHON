import { Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { restaurants } from "../data/restaurants";
import { useCart } from "../context/CartContext";
import ImageWithFallback from "../components/ImageWithFallback";
import BackButton from "../components/BackButton";

export default function RestaurantMenu() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [quantities, setQuantities] = useState({});

  const restaurant = restaurants.find((item) => item.id === Number(id));

  const categories = useMemo(() => {
    if (!restaurant) return [];
    return ["All", ...new Set(restaurant.menu.map((item) => item.category))];
  }, [restaurant]);

  const menuItems = useMemo(() => {
    if (!restaurant) return [];
    return selectedCategory === "All"
      ? restaurant.menu
      : restaurant.menu.filter((item) => item.category === selectedCategory);
  }, [restaurant, selectedCategory]);

  const updateQuantity = (itemId, delta) => {
    setQuantities((current) => ({
      ...current,
      [itemId]: Math.max(1, (current[itemId] || 1) + delta)
    }));
  };

  const handleAddToCart = (item) => {
    const quantity = quantities[item.id] || 1;
    for (let i = 0; i < quantity; i += 1) {
      addToCart(item);
    }
  };

  if (!restaurant) {
    return <div className="page-empty">Restaurant not found.</div>;
  }

  return (
    <section className="restaurant-menu-page">
      <BackButton label="Back to restaurants" fallback="/restaurants" />

      <div className="restaurant-banner">
        <ImageWithFallback src={restaurant.image} alt={restaurant.name} />
        <div className="restaurant-banner-overlay">
          <span>{restaurant.category}</span>
          <h2>{restaurant.name}</h2>
          <div className="banner-meta">
            <span className="rating">
              <Star size={14} fill="currentColor" /> {restaurant.rating}
            </span>
            <span>{restaurant.reviews}</span>
            <span>{restaurant.time}</span>
            <span>{restaurant.location}</span>
          </div>
        </div>
      </div>

      <div className="menu-category-filter">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="restaurant-menu-grid">
        {menuItems.map((item) => (
          <div className="menu-item-card" key={item.id}>
            <ImageWithFallback src={item.image} alt={item.name} />
            <div className="menu-item-body">
              <div className="menu-item-header">
                <h3>{item.name}</h3>
                <strong>₹{item.price}</strong>
              </div>
              <p>{item.category}</p>

              <div className="menu-item-actions">
                <div className="quantity-box small-box">
                  <button type="button" onClick={() => updateQuantity(item.id, -1)}><Minus size={12} /></button>
                  <span>{quantities[item.id] || 1}</span>
                  <button type="button" onClick={() => updateQuantity(item.id, 1)}><Plus size={12} /></button>
                </div>

                <button type="button" className="add-cart-btn" onClick={() => handleAddToCart(item)}>
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

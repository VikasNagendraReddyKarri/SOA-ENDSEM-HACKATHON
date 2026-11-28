import { Clock3, Heart, MapPin, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ImageWithFallback from "./ImageWithFallback";

export default function RestaurantCard({ restaurant }) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("quickbite-favourites") || "[]");
    setLiked(saved.includes(restaurant.id));
  }, [restaurant.id]);

  const toggleFavourite = () => {
    const saved = JSON.parse(localStorage.getItem("quickbite-favourites") || "[]");
    const next = liked
      ? saved.filter((id) => id !== restaurant.id)
      : [...saved, restaurant.id];
    localStorage.setItem("quickbite-favourites", JSON.stringify(next));
    setLiked(!liked);
    window.dispatchEvent(new Event("quickbite-favourites-change"));
  };

  return (
    <article className="restaurant-card">
      <div className="restaurant-image">
        <ImageWithFallback src={restaurant.image} alt={restaurant.name} />
        <button
          className={`icon-pill heart-pill ${liked ? "liked" : ""}`}
          type="button"
          onClick={toggleFavourite}
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
        >
          <Heart size={18} />
        </button>
        <div className="delivery-time">
          <Clock3 size={14} />
          {restaurant.time}
        </div>
      </div>

      <div className="restaurant-info">
        <h3>{restaurant.name}</h3>
        <p className="category-text">{restaurant.category}</p>

        <div className="restaurant-meta">
          <span className="rating">
            <Star size={14} fill="currentColor" />
            {restaurant.rating}
          </span>
          <span>({restaurant.reviews})</span>
          <span>•</span>
          <span>
            <MapPin size={12} /> {restaurant.location}
          </span>
        </div>

        <div className="restaurant-bottom">
          <span className="delivery-badge">
            {restaurant.offer === "Free Delivery" ? "✓ Free Delivery" : restaurant.offer}
          </span>
          <Link to={`/restaurants/${restaurant.id}`} className="view-menu-btn">
            View Menu
          </Link>
        </div>
      </div>
    </article>
  );
}

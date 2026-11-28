import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { restaurants } from "../data/restaurants";
import BackButton from "../components/BackButton";
import RestaurantCard from "../components/RestaurantCard";
import { useEffect, useState } from "react";

export default function Favourites() {
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("quickbite-favourites") || "[]"));

  useEffect(() => {
    const handleStorage = () => setSaved(JSON.parse(localStorage.getItem("quickbite-favourites") || "[]"));
    window.addEventListener("storage", handleStorage);
    window.addEventListener("quickbite-favourites-change", handleStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("quickbite-favourites-change", handleStorage);
    };
  }, []);

  const favourites = restaurants.filter((restaurant) => saved.includes(restaurant.id));

  if (!favourites.length) {
    return (
      <section className="page-empty">
        <BackButton label="Back" />
        <Heart size={40} />
        <h2>Your favourites</h2>
        <p>Save restaurants and dishes you love.</p>
        <Link to="/restaurants" className="primary-btn">Explore restaurants</Link>
      </section>
    );
  }

  return (
    <section className="favourites-page">
      <BackButton label="Back" />
      <h2>Your favourites</h2>
      <div className="restaurant-grid">
        {favourites.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </section>
  );
}

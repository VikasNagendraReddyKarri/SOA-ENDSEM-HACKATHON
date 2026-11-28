import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import RestaurantCard from "../components/RestaurantCard";
import { restaurants } from "../data/restaurants";

export default function Restaurants() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [sortBy, setSortBy] = useState("recommended");
  const category = searchParams.get("category") || "";

  useEffect(() => {
    setQuery(searchParams.get("search") || "");
  }, [searchParams]);

  const filtered = restaurants
    .filter((restaurant) =>
      (!category ||
        restaurant.category.toLowerCase().includes(category.toLowerCase()) ||
        restaurant.menu.some((item) =>
          `${item.name} ${item.category}`.toLowerCase().includes(category.toLowerCase())
        )) &&
      (!query ||
        restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.category.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.menu.some((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        ))
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "time") return Number(a.time.replace(" min", "")) - Number(b.time.replace(" min", ""));
      return 0;
    });

  const handleQueryChange = (value) => {
    setQuery(value);
    if (value) setSearchParams({ search: value }, { replace: true });
    else setSearchParams({}, { replace: true });
  };

  return (
    <section className="section restaurants-page">
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="section-heading inline-controls">
        <div>
          <h2>{category ? `${category} Restaurants` : "Restaurants"}</h2>
          <p>{category ? `Available ${category.toLowerCase()} dishes near you` : "Find your favourite local food spots"}</p>
        </div>

        <div className="toolbar">
          <div className="search-box restaurants-search">
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search restaurants"
            />
          </div>

          <div className="filter-box">
            <SlidersHorizontal size={16} />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="rating">Top Rated</option>
              <option value="time">Fastest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="restaurant-grid">
        {filtered.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
      {!filtered.length && (
        <div className="page-empty">
          <h3>No restaurants found</h3>
          <p>Try a different restaurant name, cuisine, or dish.</p>
        </div>
      )}
    </section>
  );
}

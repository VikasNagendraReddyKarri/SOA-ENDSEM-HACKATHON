import { Link } from "react-router-dom";

export default function CategoryCard({ emoji, name }) {
  return (
    <Link
      to={`/restaurants?category=${encodeURIComponent(name)}`}
      className="category-card"
    >
      <div className="category-icon">{emoji}</div>
      <span>{name}</span>
    </Link>
  );
}

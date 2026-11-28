import { Plus } from "lucide-react";
import ImageWithFallback from "./ImageWithFallback";

export default function FoodCard({ dish, onAdd }) {
  return (
    <article className="dish-card">
      <div className="dish-image">
        <ImageWithFallback src={dish.image} alt={dish.name} />
        <button type="button" className="dish-add" onClick={() => onAdd(dish)}>
          <Plus size={18} />
        </button>
      </div>
      <div className="dish-info">
        <h3>{dish.name}</h3>
        <strong>₹{dish.price}</strong>
      </div>
    </article>
  );
}

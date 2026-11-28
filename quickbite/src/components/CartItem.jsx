import { Minus, Plus, Trash2 } from "lucide-react";
import ImageWithFallback from "./ImageWithFallback";

export default function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <ImageWithFallback src={item.image} alt={item.name} />
        <div>
          <h4>{item.name}</h4>
          <p>₹{item.price} each</p>
        </div>
      </div>

      <div className="cart-controls">
        <div className="quantity-box">
          <button type="button" onClick={() => onDecrement(item.id)}><Minus size={14} /></button>
          <span>{item.quantity}</span>
          <button type="button" onClick={() => onIncrement(item.id)}><Plus size={14} /></button>
        </div>
        <strong>₹{item.price * item.quantity}</strong>
        <button type="button" className="remove-btn" onClick={() => onRemove(item.id)}>
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

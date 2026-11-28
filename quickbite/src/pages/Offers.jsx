import { BadgePercent } from "lucide-react";
import { useState } from "react";
import { coupons } from "../data/dishes";
import { useCart } from "../context/CartContext";
import BackButton from "../components/BackButton";

export default function Offers() {
  const { setCoupon } = useCart();
  const [message, setMessage] = useState("");

  const applyOffer = (coupon) => {
    setCoupon(coupon);
    setMessage(`${coupon.code} applied successfully`);
  };

  return (
    <section className="offers-page">
      <BackButton label="Back" />
      <h2>Offers & Coupons</h2>
      {message && <p className="coupon-message success">{message}</p>}
      <div className="offers-grid">
        {coupons.map((coupon) => (
          <div className="offer-card" key={coupon.code}>
            <BadgePercent size={24} />
            <div>
              <strong>{coupon.code}</strong>
              <p>{coupon.description}</p>
            </div>
            <button type="button" onClick={() => applyOffer(coupon)}>Apply</button>
          </div>
        ))}
      </div>
    </section>
  );
}

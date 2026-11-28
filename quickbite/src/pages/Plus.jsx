import { Check, Crown, Truck, Wallet, Zap } from "lucide-react";
import { useState } from "react";
import BackButton from "../components/BackButton";

const benefits = [
  { icon: Truck, title: "Free delivery", text: "Unlimited free delivery on eligible orders." },
  { icon: Wallet, title: "Member-only savings", text: "Unlock special offers and extra discounts." },
  { icon: Zap, title: "Priority support", text: "Get faster help whenever you need it." }
];

export default function Plus() {
  const [active, setActive] = useState(() => localStorage.getItem("quickbite-plus") === "active");

  const toggleMembership = () => {
    const next = !active;
    setActive(next);
    localStorage.setItem("quickbite-plus", next ? "active" : "inactive");
  };

  return (
    <section className="plus-page">
      <BackButton label="Back" />
      <div className="plus-hero">
        <div>
          <span className="plus-eyebrow"><Crown size={16} /> QUICKBITE PLUS</span>
          <h2>More food. Less delivery fee.</h2>
          <p>Enjoy free delivery, exclusive offers, and priority support with one simple membership.</p>
          <button type="button" className="primary-btn" onClick={toggleMembership}>
            {active ? <><Check size={16} /> Plus Active</> : "Join QuickBite Plus"}
          </button>
        </div>
        <div className="plus-price"><strong>₹99</strong><span>/ month</span></div>
      </div>

      <div className="plus-benefits">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div className="plus-benefit" key={title}>
            <Icon size={22} />
            <div><h3>{title}</h3><p>{text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

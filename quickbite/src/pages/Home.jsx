import { ArrowRight, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";
import FoodCard from "../components/FoodCard";
import RestaurantCard from "../components/RestaurantCard";
import { categoryList, restaurants } from "../data/restaurants";
import { dishes } from "../data/dishes";
import { useCart } from "../context/CartContext";

export default function Home() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleNavigate = (path) => navigate(path);

  return (
    <>
      <section className="hero-section">
        <div className="hero">
          <div className="hero-content">
            <small>DELICIOUS FOOD • DELIVERED HAPPINESS</small>
            <h2>
              Cravings?
              <br />
              We&apos;ve got <span>QuickBite!</span>
            </h2>
            <p>
              Explore top restaurants, amazing deals and your favourite dishes —
              all in one place.
            </p>
            <Link to="/restaurants" className="primary-btn">
              Order Now
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-food">
            <div className="food-circle">🍛</div>
          </div>
        </div>

        <div className="offer-banner">
          <span>FIRST ORDER OFFER</span>
          <h3>50% OFF</h3>
          <p>on your first order</p>
          <button type="button" onClick={() => handleNavigate("/offers")}>
            Order Now <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="categories">
        {categoryList.map(({ emoji, name }) => (
          <CategoryCard key={name} emoji={emoji} name={name} />
        ))}
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <h2>Top Restaurants Near You</h2>
            <p>Popular restaurants loved by QuickBite users</p>
          </div>
          <button type="button" onClick={() => handleNavigate("/restaurants")}>
            See All <ArrowRight size={17} />
          </button>
        </div>

        <div className="restaurant-grid">
          {restaurants.slice(0, 6).map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      <section className="promotions">
        <div className="promotion orange">
          <div>
            <span>🔥 SPECIAL OFFER</span>
            <h2>
              Delicious Offers
              <br />
              Just for You!
            </h2>
            <p>Save more on your favourite food.</p>
            <button type="button" onClick={() => handleNavigate("/offers")}>
              View Offers <ArrowRight size={16} />
            </button>
          </div>
          <div className="promo-food">🍔</div>
        </div>

        <div className="promotion green">
          <div>
            <span>👑 QuickBite Plus</span>
            <h2>Unlimited Free Delivery</h2>
            <p>Exclusive offers • Priority support</p>
            <button type="button" onClick={() => handleNavigate("/plus")}>
              Join Now <ArrowRight size={16} />
            </button>
          </div>
          <div className="scooter">🛵</div>
        </div>

        <div className="promotion blue">
          <div>
            <span>🎁 REFER & EARN</span>
            <h2>Get ₹100 for every friend</h2>
            <p>Your friends get rewards too.</p>
            <button type="button" onClick={() => handleNavigate("/offers")}>
              Refer Now <ArrowRight size={16} />
            </button>
          </div>
          <div className="gift">🎁</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <h2>Popular Dishes</h2>
            <p>Most ordered dishes around you</p>
          </div>
          <button type="button" onClick={() => handleNavigate("/restaurants")}>
            See All <ArrowRight size={17} />
          </button>
        </div>

        <div className="dish-grid">
          {dishes.map((dish) => (
            <FoodCard key={dish.id} dish={dish} onAdd={addToCart} />
          ))}
        </div>
      </section>

      <footer>
        <div>
          <h2>
            Quick<span>Bite</span>
          </h2>
          <p>Good Food. Happier You.</p>
        </div>
        <p>© 2026 QuickBite. All rights reserved.</p>
      </footer>
    </>
  );
}

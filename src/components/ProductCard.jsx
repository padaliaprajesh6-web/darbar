import "./ProductCard.css";
import { NavLink } from "react-router-dom";

export default function ProductCard({ item }) {

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 !== 0;
    const empty = 5 - full - (half ? 1 : 0);

    return (
      <span className="stars">
        {"★".repeat(full)}
        {half && "☆"}
        {"☆".repeat(empty)}
      </span>
    );
  };

  return (
    <NavLink to={`/product/${item.id}`} className="product-card-link">
      <div className="product-card">

        {item.tag && <span className="product-tag">{item.tag}</span>}

        <div className="product-img">
          <img src={item.image} alt={item.name} />
        </div>

        <div className="product-info">
          <h3>{item.name}</h3>
          <p className="price">₹{item.price}</p>
          <div className="rating">
            {renderStars(item.rating)}
          </div>
        </div>

      </div>
    </NavLink>
  );
}
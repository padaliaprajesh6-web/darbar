import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import "./ProductDetail.css";

export default function ProductDetail() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) return <p>Product not found</p>;

  const total = product.price * quantity;

  return (
    <div className="detail-container">

      <div className="detail-left">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="detail-right">

        <h1>{product.name}</h1>

        <div className="rating">
          {"★".repeat(Math.floor(product.rating))}
          {"☆".repeat(5 - Math.floor(product.rating))}
          <span> ({product.rating})</span>
        </div>

        <p className="description">{product.description}</p>

        <h2>₹{product.price}</h2>

        {/* SIZE */}
        <div className="size-section">
          <p>Select Size:</p>
          <div className="size-options">
            {product.sizes.map(size => (
              <button
                key={size}
                className={selectedSize === size ? "selected" : ""}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* QUANTITY */}
        <div className="quantity-section">
          <p>Quantity:</p>
          <div className="quantity-selector">
            <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>

        <h3>Total: ₹{total}</h3>

        <div className="detail-buttons">
          <button onClick={() => addToCart({...product, quantity, selectedSize})}>
            Add to Cart
          </button>
          <button className="buy" onClick={() => navigate("/payment")}>
            Buy Now
          </button>
        </div>

      </div>
    </div>
  );
}
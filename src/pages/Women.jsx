import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Pages.css";

export default function Women() {
  const womenProducts = products.filter(
    (item) => item.category === "women"
  );

  return (
    <div className="page-container">
      <h1 className="page-title">Women Shirts</h1>

      <div className="products-grid">
        {womenProducts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
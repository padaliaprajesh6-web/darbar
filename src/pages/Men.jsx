import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Pages.css";

export default function Men() {
  const menProducts = products.filter(
    (item) => item.category === "men"
  );

  return (
    <div className="page-container">
      <h1 className="page-title">Men Shirts</h1>

      <div className="products-grid">
        {menProducts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Pages.css";

export default function Child() {
  const childProducts = products.filter(
    (item) => item.category === "child"
  );

  return (
    <div className="page-container">
      <h1 className="page-title">Kids Shirts</h1>

      <div className="products-grid">
        {childProducts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
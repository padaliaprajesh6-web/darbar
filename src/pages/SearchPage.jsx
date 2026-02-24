import { useParams } from "react-router-dom";
import products from "../data/products";

export default function SearchPage() {
  const { query } = useParams();

  const filtered = products.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Search Results for: {query}</h2>

      {filtered.length === 0 && <p>No products found</p>}

      <div className="product-grid">
        {filtered.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
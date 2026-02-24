import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaTruck, FaShieldAlt, FaUndo, FaHeadset } from "react-icons/fa";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const sliderImages = [
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80"
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">

      {/* 🔥 SLIDER */}
      <div className="slider">
        <img src={sliderImages[current]} alt="slider" />
        <div className="slider-text">
          <h1>STYLESPOT COLLECTION</h1>
          <p>Upgrade Your Fashion Game</p>
        </div>
      </div>

      {/* 🔥 COLLECTION */}
      <h2 className="section-title">Shop By Collection</h2>
      <div className="collection">

        <div className="collection-card">
          <img
            src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
            alt="men"
          />
          <h3>Men</h3>
          <button onClick={() => navigate("/men")}>Shop Now</button>
        </div>

        <div className="collection-card">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80"
            alt="women"
          />
          <h3>Women</h3>
          <button onClick={() => navigate("/women")}>Shop Now</button>
        </div>

        <div className="collection-card">
          <img
            src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80"
            alt="child"
          />
          <h3>Kids</h3>
          <button onClick={() => navigate("/child")}>Shop Now</button>
        </div>

      </div>

      {/* 🔥 TRENDING FIXED */}
      {/* 🔥 TRENDING NOW */}
<h2 className="section-title">Trending Now</h2>
<div className="trending">

  <div className="trend-card">
    <img 
      src="https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"
      alt="trend1"
    />
  </div>

  <div className="trend-card">
    <img 
      src="https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg"
      alt="trend2"
    />
  </div>

  <div className="trend-card">
    <img 
      src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg"
      alt="trend3"
    />
  </div>

  <div className="trend-card">
    <img 
      src="https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg"
      alt="trend4"
    />
  </div>

</div>
      {/* 🔥 WHY CHOOSE US SECTION */}
      <div className="features">

        <div className="feature-box">
          <FaTruck className="feature-icon" />
          <h4>Free Shipping</h4>
          <p>On all orders above ₹999</p>
        </div>

        <div className="feature-box">
          <FaShieldAlt className="feature-icon" />
          <h4>Secure Payment</h4>
          <p>100% Safe & Secure Checkout</p>
        </div>

        <div className="feature-box">
          <FaUndo className="feature-icon" />
          <h4>Easy Returns</h4>
          <p>7 Days Return Policy</p>
        </div>

        <div className="feature-box">
          <FaHeadset className="feature-icon" />
          <h4>24/7 Support</h4>
          <p>Dedicated Customer Help</p>
        </div>

      </div>

    </div>
  );
}
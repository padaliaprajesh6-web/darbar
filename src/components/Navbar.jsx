import { NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState, useRef, useEffect } from "react";
import products from "../data/products";
import "./Navbar.css";

export default function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const userRef = useRef();
  const searchRef = useRef();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // 🔥 Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) {
        setShowDropdown(false);
      }

      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // 🔥 Filter products live
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    setShowSearchResults(value.trim() !== "");
  };

  const handleEnter = (e) => {
    if (e.key === "Enter" && search.trim() !== "") {
      navigate(`/search/${search}`);
      setShowSearchResults(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        FASHION
      </div>

      <ul className="nav-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/men">Men</NavLink></li>
        <li><NavLink to="/women">Women</NavLink></li>
        <li><NavLink to="/child">Child</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
      </ul>

      <div className="nav-right">

        {/* 🔍 SEARCH */}
        <div className="search-container" ref={searchRef}>
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products"
              value={search}
              onChange={handleSearchChange}
              onKeyDown={handleEnter}
            />
          </div>

          {showSearchResults && (
            <div className="search-dropdown">
              {filteredProducts.length > 0 ? (
                filteredProducts.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className="search-item"
                    onClick={() => {
                      navigate(`/product/${item.id}`);
                      setSearch("");
                      setShowSearchResults(false);
                    }}
                  >
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p>{item.name}</p>
                      <span>₹{item.price}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-result">No products found</p>
              )}
            </div>
          )}
        </div>

        {/* 👤 USER */}
        <div
  className="user-icon"
  onClick={() => navigate("/login")}
>
  <User size={22} />
</div>

        {/* 🛒 CART */}
        <NavLink to="/cart" className="cart-icon">
          <ShoppingCart />
          <span className="cart-count">{totalItems}</span>
        </NavLink>
      </div>
    </nav>
  );
}
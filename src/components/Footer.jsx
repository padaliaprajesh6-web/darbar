import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-brand">
          <h2>FASHION</h2>
          <p>Premium Fashion Store for Men, Women & Kids.</p>

          {/* 🔥 Social Icons */}
          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <p onClick={() => navigate("/")}>Home</p>
          <p onClick={() => navigate("/men")}>Men</p>
          <p onClick={() => navigate("/women")}>Women</p>
          <p onClick={() => navigate("/child")}>Kids</p>
          <p onClick={() => navigate("/about")}>About</p>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: support@fashion.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Ahmedabad, India</p>
        </div>

      </div>

      
    </footer>
  );
}
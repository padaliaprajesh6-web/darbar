import "./About.css";

export default function About() {
  return (
    <div className="about">

      {/* 🔥 HERO SECTION */}
      <div className="about-hero">
        <img
          src="https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg"
          alt="about"
        />
        <div className="about-hero-text">
          <h1>About FASHION</h1>
          <p>Where Style Meets Confidence</p>
        </div>
      </div>

      {/* 🔥 OUR STORY */}
      <div className="about-section">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            FASHION was created with one goal — to deliver premium quality
            fashion at affordable prices. We believe style is not about
            expensive brands, it's about confidence.
          </p>
          <p>
            From Men’s wear to Women’s and Kids’ collection, we bring modern,
            trendy and comfortable clothing for everyone.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg"
            alt="team"
          />
        </div>
      </div>

      {/* 🔥 WHY CHOOSE US */}
      <div className="about-features">
        <h2>Why Choose Us</h2>
        <div className="feature-grid">
          <div className="feature-box">
            <h3>✨ Premium Quality</h3>
            <p>Carefully selected fabrics with top-notch stitching.</p>
          </div>

          <div className="feature-box">
            <h3>🚚 Fast Delivery</h3>
            <p>Quick and reliable shipping across India.</p>
          </div>

          <div className="feature-box">
            <h3>💳 Secure Payment</h3>
            <p>100% secure online transactions.</p>
          </div>

          <div className="feature-box">
            <h3>🔄 Easy Returns</h3>
            <p>7-day hassle-free return policy.</p>
          </div>
        </div>
      </div>

      {/* 🔥 CONTACT SECTION */}
     {/* 🔥 CONTACT SECTION */}
<div className="contact-section">
  <h2>Contact Us</h2>
  <p className="contact-subtitle">
    We'd love to hear from you. Send us a message!
  </p>

  <form className="contact-form">
    <div className="input-group">
      <input type="text" required />
      <label>Full Name</label>
    </div>

    <div className="input-group">
      <input type="email" required />
      <label>Email Address</label>
    </div>

    <div className="input-group">
      <input type="text" required />
      <label>Subject</label>
    </div>

    <div className="input-group">
      <textarea rows="4" required></textarea>
      <label>Your Message</label>
    </div>

    <button type="submit">Send Message</button>
  </form>

  <div className="contact-info">
    <p>📧 fashion22@gmail.com</p>
    <p>📞 +91 9104579748</p>
    <p>📍 Ahmedabad, India</p>
  </div>
</div>
    </div>
  );
}
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const totalAmount = location.state?.total || 0;

  const [cardNumber, setCardNumber] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Format Card Number
  const handleCardChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    value = value.substring(0, 16);
    const formatted = value.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  };

  // Format Expiry
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    value = value.substring(0, 4);

    if (value.length >= 3) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    }

    setExpiry(value);
  };

  // CVV only 3 digits
  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    value = value.substring(0, 3);
    setCvv(value);
  };

  const handlePayment = () => {
    if (!cardNumber || !name || !expiry || !cvv) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        navigate("/");
      }, 2000);
    }, 2000);
  };

  if (!location.state?.total) {
    navigate("/");
  }

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2>💳 Card Payment</h2>
        <h3>Total: ₹{totalAmount}</h3>

        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={handleCardChange}
        />

        <input
          type="text"
          placeholder="Card Holder Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="row">
          <input
            type="text"
            placeholder="MM/YY"
            value={expiry}
            onChange={handleExpiryChange}
          />

          <input
            type="text"
            placeholder="CVV"
            value={cvv}
            onChange={handleCvvChange}
          />
        </div>

        <button onClick={handlePayment} disabled={loading}>
          {loading ? "Processing..." : "Pay Now"}
        </button>

        {success && <p className="success">✅ Payment Successful!</p>}
      </div>
    </div>
  );
}
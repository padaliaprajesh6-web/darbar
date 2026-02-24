export default function Success() {
  return (
    <div style={{
      minHeight: "90vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column"
    }}>
      <h1>🎉 Payment Successful!</h1>
      <p>Your order has been placed successfully.</p>
    </div>
  );
}
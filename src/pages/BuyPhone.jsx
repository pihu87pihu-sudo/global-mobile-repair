import phones from "../data/phones";

function BuyPhone() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Buy Phones</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {phones.map((phone) => (
          <div
            key={phone.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
            }}
          >
            <img
              src={phone.image}
              alt={phone.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />

            <h3>{phone.name}</h3>

            <p>₹{phone.price}</p>

            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BuyPhone;
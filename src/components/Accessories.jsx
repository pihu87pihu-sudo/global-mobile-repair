import "./Accessories.css";

function Accessories() {
  return (
    <section id="accessories" className="accessories">
      <div className="accessories-container">
        <h2>Mobile Accessories</h2>

        <div className="accessories-grid">
          <div className="accessory-card">
            <h3>Mobile Covers</h3>
            <p>Stylish and protective covers for all brands.</p>
          </div>

          <div className="accessory-card">
            <h3>Screen Guards</h3>
            <p>Tempered glass and screen protection.</p>
          </div>

          <div className="accessory-card">
            <h3>Chargers</h3>
            <p>Fast charging adapters and cables.</p>
          </div>

          <div className="accessory-card">
            <h3>Earphones</h3>
            <p>Wired and wireless earphones available.</p>
          </div>

          <div className="accessory-card">
            <h3>Bluetooth Speakers</h3>
            <p>Portable speakers with premium sound.</p>
          </div>

          <div className="accessory-card">
            <h3>Power Banks</h3>
            <p>High-capacity power banks for travel.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Accessories;
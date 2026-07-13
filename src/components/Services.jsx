import "./Services.css";

function Services() {
  return (
   <section id="services" className="services">
      <div className="container">
        <h2>Our Services</h2>

        <div className="service-grid">
          <div className="service-card">
            <h3>Screen Repair</h3>
            <p>Broken screen replacement for all smartphones.</p>
          </div>

          <div className="service-card">
            <h3>Battery Replacement</h3>
            <p>Fast battery replacement service.</p>
          </div>

          <div className="service-card">
            <h3>Charging Repair</h3>
            <p>Charging port repair and replacement.</p>
          </div>

          <div className="service-card">
            <h3>Software Service</h3>
            <p>Unlocking, flashing and software updates.</p>
          </div>

          <div className="service-card">
            <h3>Buy & Sell Phones</h3>
            <p>Purchase and sell old or new smartphones.</p>
          </div>

          <div className="service-card">
            <h3>Accessories</h3>
            <p>Chargers, earphones, covers and more.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
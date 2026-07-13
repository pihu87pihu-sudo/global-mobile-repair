import "./HeroSection.css";
import heroImage from "../../assets/images/hero-banner.jpg";

function HeroSection() {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroImage})`,
      }}
    >
      <div className="hero-content">
        <h1>REPAIR • BUY • SELL</h1>

        <p>
          Mobile Repairing, Buying & Selling Solutions Under One Roof
        </p>

        <div className="hero-buttons">
          <a
            href="https://wa.me/919044066172"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-whatsapp"
          >
            WhatsApp Now
          </a>

          <a
            href="tel:+919044066172"
            className="hero-call"
          >
            Call Now
          </a>

          <a
            href="/book-technician"
            className="hero-book"
          >
            Book Technician
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
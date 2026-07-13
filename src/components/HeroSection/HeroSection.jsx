import "./HeroSection.css";
import heroImage from "../../assets/images/hero-banner.jpg";
import { Link } from "react-router-dom";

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

          <Link
            to="/book-technician"
            className="hero-book"
          >
            Book Technician
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
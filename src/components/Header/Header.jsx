import "./Header.css";
import { siteConfig } from "../../data/siteConfig";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="logo-section">
          <div className="logo-box">GMRN</div>

          <div className="company-info">
            <h1>{siteConfig.companyName}</h1>
          </div>
        </div>

        <div className="action-buttons">
          <a href="tel:+917050865086" className="call-btn">
            Call Now
          </a>

          <a
            href="https://wa.me/919044066172"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <a href="/#services">Services</a>
          </li>

          <li>
            <Link to="/buy-phone">Buy Phone</Link>
          </li>

          <li>
            <Link to="/sell-phone">Sell Phone</Link>
          </li>

          <li>
            <Link to="/accessories">Accessories</Link>
          </li>

          <li>
            <a href="/#about">About Us</a>
          </li>

          <li>
            <a href="/#contact">Contact Us</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
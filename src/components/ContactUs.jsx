import "./ContactUs.css";

function ContactUs() {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2>Contact Us</h2>

        <p>📍 Dehri-on-Sone, Rohtas, Bihar</p>
        <p>📞 +91 7050865086, 9044066172</p>
        <p>📧 rounaqnandu@gmail.com , and smr78391@gmail.com</p>

        <div className="contact-buttons">
          <a
            href="https://wa.me/9044066172"
            className="whatsapp-btn"
          >
            WhatsApp
          </a>

          <a
            href="tel:+919044066172"
            className="call-btn"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactUs;
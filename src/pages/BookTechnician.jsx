import { useState } from "react";
import "./BookTechnician.css";
import heroImage from "../assets/images/hero-banner.jpg";

function BookTechnician() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    whatsapp: "",
    address: "",
    brand: "",
    model: "",
    problem: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
📱 NEW TECHNICIAN BOOKING

👤 Name: ${formData.name}
📞 Mobile: ${formData.mobile}
💬 WhatsApp: ${formData.whatsapp}

🏠 Address:
${formData.address}

📱 Brand: ${formData.brand}
📲 Model: ${formData.model}

🔧 Problem:
${formData.problem}

📅 Visit Date: ${formData.date}
⏰ Visit Time: ${formData.time}
`;

    const whatsappUrl = `https://wa.me/919044066172?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
  className="booking-page"
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${heroImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
      <div className="booking-container">
        <h1 className="booking-title">Book Technician</h1>

        <p className="booking-subtitle">
          Fill the details below and our technician will visit your location.
        </p>

        <form onSubmit={handleSubmit} className="booking-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="whatsapp"
            placeholder="WhatsApp Number"
            value={formData.whatsapp}
            onChange={handleChange}
          />

          <input
            type="text"
            name="address"
            placeholder="Full Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="brand"
            placeholder="Mobile Brand (Samsung, Vivo, Oppo...)"
            value={formData.brand}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="model"
            placeholder="Mobile Model"
            value={formData.model}
            onChange={handleChange}
          />

          <textarea
            name="problem"
            rows="5"
            placeholder="Describe Mobile Problem"
            value={formData.problem}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />

          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />

          <button type="submit" className="booking-submit">
            Submit Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookTechnician;
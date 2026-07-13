import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import HeroSection from "./components/HeroSection/HeroSection";
import Services from "./components/Services";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

import BuyPhone from "./pages/BuyPhone";
import SellPhone from "./pages/SellPhone";
import Accessories from "./pages/Accessories";
import BookTechnician from "./pages/BookTechnician";

function HomePage() {
  return (
    <>
      <HeroSection />
      <Services />
      <AboutUs />
      <ContactUs />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/buy-phone" element={<BuyPhone />} />
        <Route path="/sell-phone" element={<SellPhone />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/book-technician" element={<BookTechnician />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
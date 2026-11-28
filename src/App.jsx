import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Bookings from "./pages/Bookings";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/PreLoader";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Preloader />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
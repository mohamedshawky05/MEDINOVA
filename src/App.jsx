import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop";

// الصفحة الرئيسية
import HomePage from "./Components/HomePage";

// الصفحات الأخرى
import About from "./pages/About";
import Services from "./pages/Service";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import BlogGrid from "./pages/BlogGrid";
import BlogDetail from "./pages/BlogDetail";
import TheTeam from "./pages/TheTeam";
import Testimonial from "./pages/Testimonial";
import Appointment from "./pages/Appointment";
import Search from "./pages/Search";

function App() {
  return (
    <>
      <Navbar />

      {/* 👇 هنا */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />

        {/* Dropdown Service Pages */}
        <Route path="/bloggrid" element={<BlogGrid />} />
        <Route path="/blogdetail" element={<BlogDetail />} />
        <Route path="/theteam" element={<TheTeam />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/search" element={<Search />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

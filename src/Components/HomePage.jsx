// src/Components/HomePage.jsx
import Hero from "./Hero";    //hero
import About from "./About"; //About
import Services from "./Services";   //Services
import Appointment from "./Appointment";  //Appointment
import MedicalPackages from "./MedicalPackages";  //MedicalPackages
import DoctorCardsSwiper from "./DoctorCardsSwiper";  //DoctorCardsSwiper
import FindDoctorHero from "./FindDoctorHero"; //FindDoctorHero
import TestimonialSwiper from "./TestimonialSwiper";   //TestimonialSwiper
import BlogSection from "./BlogSection";  //BlogSection

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Services Section */}
      <Services />

      {/* Appointment Section */}
      <Appointment />

      {/* Medical Packages / Pricing */}
      <MedicalPackages />

      {/* Doctors Swiper */}
      <DoctorCardsSwiper />

      {/* Find Doctor Hero */}
      <FindDoctorHero />

      {/* Testimonials */}
      <TestimonialSwiper />

      {/* Blog Section */}
      <BlogSection />
    </div>
  );
};

export default HomePage;

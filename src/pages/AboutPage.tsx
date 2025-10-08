import React from 'react';
import { About } from '../components/About';
import { VisionMission } from '../components/VisionMission';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Hero } from '../components/Hero';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <>
      {/* You can have a different Hero for the about page */}
      <section
  id="AboutHero"
  className="relative h-[550px] bg-primary-light py-20 md:py-28 flex items-center justify-center text-center"
>
  {/* Background image */}
  <div 
    className="absolute inset-0 bg-cover bg-center opacity-100"
    style={{
      backgroundImage:
        "url('https://static.vecteezy.com/system/resources/previews/006/712/977/non_2x/abstract-health-medical-science-healthcare-icon-digital-technology-doctor-concept-modern-innovation-treatment-medicine-on-hi-tech-future-blue-background-for-wallpaper-template-web-design-vector.jpg')",
    }}
  ></div>

  {/* Overlay for readability */}
  <div className="absolute inset-0 bg-primary-dark/70"></div>

  {/* Content */}
  <div className="relative z-10 container mx-auto px-6">
    <h1 className="text-4xl md:text-6xl font-Montserrat font-bold text-white leading-tight mb-6">
      About Libra Health Care
    </h1>

    <p className="text-lg md:text-xl text-gray-100 mb-6 max-w-4xl mx-auto">
      Empowering healthcare providers with reliable imaging and diagnostic solutions since 2016.
    </p>

    <p className="text-base md:text-lg text-gray-200 mb-10 max-w-4xl mx-auto">
      From cutting-edge X-ray systems to portable imaging solutions, our mission
      is to make advanced technology accessible, affordable, and impactful for
      hospitals and clinics across India.
    </p>

    <div className="flex flex-wrap justify-center gap-4">
      <Link
        to="/team"
        className="bg-secondary hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg text-lg shadow-md transition-all duration-300 transform hover:scale-105"
      >
        Meet Our Team
      </Link>
      <Link
        to="/contact"
        className="bg-white hover:bg-gray-100 text-primary-dark font-semibold py-3 px-8 rounded-lg text-lg shadow-md border border-primary transition-all duration-300 transform hover:scale-105"
      >
        Get in Touch
      </Link>
    </div>
  </div>
</section>


      <About />
      <VisionMission />
      <WhyChooseUs />
      {/* You can add more details about the company here */}
    </>
  );
};

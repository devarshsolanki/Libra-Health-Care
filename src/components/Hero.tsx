
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { QuoteModal } from './QuoteModal';

export const Hero: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="home" className="relative bg-primary-light py-20 md:py-32">
        <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: "url('https://images.pexels.com/photos/7617612/pexels-photo-7617612.jpeg')" }}></div>
        {/* <div className="absolute inset-0 bg-gradient-to-t from-white to-primary-light/50"></div> */}
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-lg md:text-6xl font-bold  text-primary-dark tracking-tight leading-tight mb-4">
            Leading Supplier of Medical Imaging & Diagnostic Equipment in India
          </h1>
          <h2 className="text-sm md:text-3xl font-semibold text-secondary mb-6">
            X-Ray Machines • OPG • C-Arm • Portable Imaging Solutions
          </h2>
          <p className="max-w-3xl mx-auto text-gray-600 mb-10 text-base md:text-lg">
            Since 2016, Libra Health Care has been a trusted partner to healthcare providers across India, delivering state-of-the-art imaging technology with a commitment to quality and service.
          </p>
          <div className="flex justify-center items-center gap-4 flex-wrap">
            <Link to="/products" className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Explore Products
            </Link>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-white hover:bg-gray-100 text-primary-dark font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg border border-primary"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </section>
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

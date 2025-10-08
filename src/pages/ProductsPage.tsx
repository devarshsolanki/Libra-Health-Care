import React, { useState } from 'react';
import { Products } from '../components/Products';
import { type Product } from '../../types';
import { QuoteModal } from '../components/QuoteModal';

interface ProductsPageProps {
  onProductSelect: (product: Product) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onProductSelect }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        id="ProductsHero"
        className="relative h-[550px] py-20 md:py-28 flex items-center justify-center text-center"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center "
          style={{
            backgroundImage:
              "url('https://static.vecteezy.com/system/resources/previews/006/712/985/non_2x/abstract-health-medical-science-healthcare-icon-digital-technology-science-concept-modern-innovation-treatment-medicine-on-hi-tech-future-blue-background-for-wallpaper-template-web-design-vector.jpg')",
          }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-primary-dark/70"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
            Advanced Imaging Solutions
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Explore our comprehensive portfolio of certified and reliable medical equipment designed for superior performance and diagnostic confidence.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-secondary hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg text-lg shadow-md transition-all duration-300 transform hover:scale-105"
            >
              Request a Quote
            </button>
            <a
              href="#products"
              className="bg-white hover:bg-gray-100 text-primary-dark font-semibold py-3 px-8 rounded-lg text-lg shadow-md border border-primary transition-all duration-300 transform hover:scale-105"
            >
              Browse Products
            </a>
          </div>
        </div>
      </section>

      <Products onProductSelect={onProductSelect} />
      {/* You could add more detailed product information, categories, etc. here */}
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

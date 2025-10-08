
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './src/components/Header';
import { Footer } from './src/components/Footer';
import { ProductModal } from './src/components/ProductModal';
import { type Product } from './types';
import { HomePage } from './src/pages/Home';
import { AboutPage } from './src/pages/AboutPage';
import { ProductsPage } from './src/pages/ProductsPage';
// import { GalleryPage } from './src/pages/GalleryPage';
import { ContactPage } from './src/pages/ContactPage';

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="bg-white text-gray-800 font-sans">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage onProductSelect={handleProductSelect} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage onProductSelect={handleProductSelect} />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;

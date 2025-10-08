
import React from 'react';
import { type Product } from '../../types';
import { PRODUCTS } from '../../constants';

interface ProductsProps {
  onProductSelect: (product: Product) => void;
}

const ProductCard: React.FC<{ product: Product; onSelect: () => void }> = ({ product, onSelect }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
    <div className="overflow-hidden h-56">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    </div>
    <div className="p-6">
      <p className="text-sm font-semibold text-secondary">{product.category}</p>
      <h3 className="text-xl font-bold text-primary-dark mt-1 mb-3">{product.name}</h3>
      <button onClick={onSelect} className="w-full bg-primary-light text-primary font-semibold py-2 px-4 rounded-lg transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        View Details
      </button>
    </div>
  </div>
);

export const Products: React.FC<ProductsProps> = ({ onProductSelect }) => {
  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">Our Products & Services</h2>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">Explore our comprehensive range of high-quality medical imaging solutions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} onSelect={() => onProductSelect(product)} />
          ))}
        </div>
      </div>
    </section>
  );
};

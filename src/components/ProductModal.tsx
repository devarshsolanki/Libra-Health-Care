
import React from 'react';
import { type Product } from '../../types';
import { DownloadIcon, ListIcon, PowerIcon, ScanIcon, SettingsIcon } from './icons/Icons';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img src={product.image} alt={product.name} className="w-full h-auto object-cover rounded-xl shadow-lg"/>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-secondary mb-1">{product.category}</span>
              <h2 className="text-3xl font-bold text-primary-dark mb-4">{product.name}</h2>
              
              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-semibold text-primary-dark border-b pb-2">Technical Specs</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2"><PowerIcon className="w-5 h-5 text-primary" /> <strong>Power:</strong> {product.specs.power}</div>
                    <div className="flex items-center gap-2"><ScanIcon className="w-5 h-5 text-primary" /> <strong>Resolution:</strong> {product.specs.resolution}</div>
                    <div className="flex items-center gap-2"><SettingsIcon className="w-5 h-5 text-primary" /> <strong>Capacity:</strong> {product.specs.capacity}</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                 <h3 className="text-lg font-semibold text-primary-dark border-b pb-2">Key Features</h3>
                 <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <ListIcon className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
              </div>

               <div className="mt-auto pt-6">
                 <a href={product.brochureUrl} download className="w-full flex items-center justify-center bg-secondary hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                   <DownloadIcon className="w-5 h-5 mr-2"/>
                   Download Brochure (PDF)
                 </a>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

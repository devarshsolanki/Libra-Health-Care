
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Logo: React.FC = () => (
  <Link to="/" className="flex items-center space-x-2">
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" fill="currentColor" opacity="0.3"/>
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.47L19.53 8.5L12 12.53L4.47 8.5L12 4.47ZM3 8.53L11 13.5V20L3 15.47V8.53ZM21 8.53V15.47L13 20V13.5L21 8.53Z" fill="currentColor"/>
    </svg>
    <span className="font-bold text-xl text-primary-dark">Libra Health Care</span>
  </Link>
);

const NavLinks: React.FC<{className?: string, onLinkClick?: () => void}> = ({className, onLinkClick}) => (
  <nav className={className}>
    <Link to="/" onClick={onLinkClick} className="text-gray-600 hover:text-primary transition-colors duration-300">Home</Link>
    <Link to="/about" onClick={onLinkClick} className="text-gray-600 hover:text-primary transition-colors duration-300">About Us</Link>
    <Link to="/products" onClick={onLinkClick} className="text-gray-600 hover:text-primary transition-colors duration-300">Products</Link>
    {/* <Link to="/gallery" onClick={onLinkClick} className="text-gray-600 hover:text-primary transition-colors duration-300">Gallery</Link> */}
    <Link to="/contact" onClick={onLinkClick} className="text-gray-600 hover:text-primary transition-colors duration-300">Contact</Link>
  </nav>
);

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Logo />
        <div className="hidden md:flex items-center space-x-8">
          <NavLinks className="flex items-center space-x-8" />
          <Link to="/contact" className="bg-secondary hover:bg-green-700 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300 transform hover:scale-105">
            Request a Quote
          </Link>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Open menu">
            <svg className="w-6 h-6 text-primary-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white py-4 px-6 border-t border-gray-200">
           <NavLinks className="flex flex-col space-y-4 items-center" onLinkClick={handleLinkClick} />
           <Link to="/contact" onClick={handleLinkClick} className="mt-4 w-full block text-center bg-secondary hover:bg-green-700 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300">
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  );
};


import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, LinkedInIcon, TwitterIcon } from './icons/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-4">Libra Health Care</h3>
            <p className="text-blue-200 max-w-md">
              Your trusted supplier for high-quality medical imaging and diagnostic equipment in Delhi and across India.
            </p>
            <p className="text-blue-200 mt-2 text-sm">"Reliable Imaging Solutions for Better Healthcare"</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-blue-200 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-blue-200 hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/gallery" className="text-blue-200 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-blue-200 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-blue-200">
              <li><p>Laxmi Nagar, Delhi – 110092</p></li>
              <li><a href="tel:+910000000000" className="hover:text-white">+91 XXXXX XXXXX</a></li>
              <li><a href="mailto:info@librahealthcare.in" className="hover:text-white">info@librahealthcare.in</a></li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" aria-label="LinkedIn" className="text-blue-200 hover:text-white"><LinkedInIcon className="w-6 h-6"/></a>
              <a href="#" aria-label="Twitter" className="text-blue-200 hover:text-white"><TwitterIcon className="w-6 h-6"/></a>
              <a href="#" aria-label="Facebook" className="text-blue-200 hover:text-white"><FacebookIcon className="w-6 h-6"/></a>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black bg-opacity-20 py-4">
        <div className="container mx-auto px-6 text-center text-sm text-blue-300">
          <p>&copy; {new Date().getFullYear()} Libra Health Care. All Rights Reserved.
          Designed and developed by <a href="https://codexdigital.ltd" className="hover:text-white">Codex Digital</a></p>
        </div>
      </div>
    </footer>
  );
};

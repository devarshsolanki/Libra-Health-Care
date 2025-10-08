
import React, { useState } from 'react';
import { PRODUCTS } from '../../constants';
import { EmailIcon, LocationIcon, PhoneIcon } from './icons/Icons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    product: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here
    alert('Thank you for your enquiry! We will get back to you soon.');
    setFormData({ name: '', organization: '', phone: '', email: '', product: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">Contact Us</h2>
          <p className="text-lg text-gray-600 mt-2">Get in touch for enquiries, quotes, and support.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 rounded-xl shadow-lg">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-2xl font-semibold text-primary-dark mb-4">Send an Enquiry</h3>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
            </div>
             <div>
              <label htmlFor="organization" className="block text-sm font-medium text-gray-700">Organization / Hospital / Clinic</label>
              <input type="text" name="organization" id="organization" value={formData.organization} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone / WhatsApp</label>
                  <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                </div>
            </div>
            <div>
                <label htmlFor="product" className="block text-sm font-medium text-gray-700">Product Interested In</label>
                <select name="product" id="product" value={formData.product} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                    <option value="">Select a product...</option>
                    {PRODUCTS.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                     <option value="Other">Other</option>
                </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message / Requirements</label>
              <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
            </div>
            <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
              Submit Enquiry
            </button>
          </form>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-primary-dark">Our Office</h3>
                <div className="space-y-3 text-gray-700">
                    <p className="flex items-start"><LocationIcon className="w-6 h-6 mr-3 text-secondary flex-shrink-0" /><span>Libra Health Care, 3/67 Ground, J-Extension, Laxmi Nagar, Delhi – 110092</span></p>
                    <p className="flex items-center"><PhoneIcon className="w-5 h-5 mr-3 text-secondary" /><a href="tel:+910000000000" className="hover:text-primary">+91 XXXXX XXXXX</a></p>
                    <p className="flex items-center"><EmailIcon className="w-5 h-5 mr-3 text-secondary" /><a href="mailto:info@librahealthcare.in" className="hover:text-primary">info@librahealthcare.in</a></p>
                </div>
            </div>
            <div>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-md">
                   <img src="https://thumbs.dreamstime.com/b/doctor-hand-touching-contact-us-sign-virtual-screen-medical-support-service-concept-59080003.jpg" alt="Map to Libra Health Care office" className="w-full h-full object-cover" />
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

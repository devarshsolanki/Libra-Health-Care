import React from "react";
import { Contact } from "../components/Contact";

export const ContactPage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
    <section className="relative text-white py-20">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://img.freepik.com/premium-vector/health-medical-insurance-digital-technology-protection-blue-dark-background_252172-217.jpg')",
    }}
  ></div>

  {/* Overlay for readability */}
  <div className="absolute inset-0 bg-black bg-opacity-60"></div>

  {/* Content */}
  <div className="relative z-10 container mx-auto px-6 text-center">
    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
      We're Here to Help You
    </h1>
    <p className="text-xl md:text-2xl mb-8">
      Reach out to us for any inquiries, support, or partnership opportunities.
    </p>
    <a
      href="#contact"
      className="bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg uppercase tracking-wide transition-all duration-300 transform hover:scale-105"
    >
      Get in Touch
    </a>
  </div>
</section>


      {/* Contact Info */}
      <section className="bg-gray-100 py-16 text-gray-800">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 px-6">
          <div>
            <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
            <ul className="space-y-4">
              <li><strong>📞 Phone:</strong> +91 98765 43210</li>
              <li><strong>📧 Email:</strong> support@yourcompany.com</li>
              <li><strong>📍 Address:</strong> 123 Business Street, Ahmedabad, India</li>
              <li><strong>🕒 Working Hours:</strong> Mon - Sat, 9 AM - 7 PM</li>
            </ul>

            {/* Social Media */}
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-primary hover:text-secondary">🌐 Facebook</a>
              <a href="#" className="text-primary hover:text-secondary">💼 LinkedIn</a>
              <a href="#" className="text-primary hover:text-secondary">📷 Instagram</a>
            </div>
          </div>

          {/* Map */}
          <div>
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.52226100519!2d72.8777!3d23.0339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f2e6f5a7d7%3A0xabcdef123456789!2sAhmedabad!5e0!3m2!1sen!2sin!4v1631456789012!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="rounded-lg shadow-lg"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <Contact />
        </div>
      </section>

      {/* FAQ Section */}
     {/* FAQ Section */}
<section className="bg-gray-50 py-16">
  <div className="container mx-auto px-6">
    <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>

    {/* 2-column layout for desktop, single column on mobile */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      <details className="bg-white shadow p-6 rounded-lg">
        <summary className="font-semibold cursor-pointer">
          How long does it take to get a reply?
        </summary>
        <p className="mt-2 text-gray-600">
          We usually respond within 24 hours on business days.
        </p>
      </details>

      <details className="bg-white shadow p-6 rounded-lg">
        <summary className="font-semibold cursor-pointer">
          Do you provide support on weekends?
        </summary>
        <p className="mt-2 text-gray-600">
          Yes, we offer limited weekend support for urgent inquiries.
        </p>
      </details>

      <details className="bg-white shadow p-6 rounded-lg">
        <summary className="font-semibold cursor-pointer">
          Can I book a demo or consultation?
        </summary>
        <p className="mt-2 text-gray-600">
          Absolutely! Use the form above and our team will schedule a session with you.
        </p>
      </details>

      <details className="bg-white shadow p-6 rounded-lg">
        <summary className="font-semibold cursor-pointer">
          What payment methods do you accept?
        </summary>
        <p className="mt-2 text-gray-600">
          We accept all major credit cards, UPI, net banking, and PayPal.
        </p>
      </details>
    </div>
  </div>
</section>

    </>
  );
};


import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary-dark">About Libra Health Care</h2>
            <p className="text-gray-600 leading-relaxed text-justify">
              Established in 2016 and founded by Mr. Ashish Sharma, Libra Health Care has rapidly grown into one of Delhi's most reputable suppliers of medical imaging and diagnostic equipment. Our journey began with a simple yet powerful mission: to make advanced medical technology accessible and affordable for healthcare providers of all sizes.
            </p>
            <p className="text-gray-600 leading-relaxed text-justify">
              We cater to a diverse clientele, including multi-specialty hospitals, local clinics, and diagnostic centers. We understand the critical role that reliable imaging plays in patient care, and we are dedicated to providing solutions that enhance diagnostic confidence and operational efficiency.
            </p>
            <p className="font-semibold text-secondary">
                Our Tagline: "Reliable Imaging Solutions for Better Healthcare"
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <img 
              src="https://img.freepik.com/premium-vector/vibrant-healthcare-illustration-depicts-medical-professionals-engaged-various-activities-using-technology-tools-modern-clinic-environment-focused-health-wellness_520881-15054.jpg" 
              alt="Medical professionals collaborating" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

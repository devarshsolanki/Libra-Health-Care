
import React from 'react';
import { TESTIMONIALS } from '../../constants';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-primary-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 mt-2">Building lasting partnerships in healthcare.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-lg flex flex-col">
              <div className="text-5xl text-primary opacity-20 mb-4">“</div>
              <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
              <div className="mt-auto border-t pt-4">
                <p className="font-bold text-primary-dark">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.organization}</p>
                 <div className="mt-4">
                    <img src={testimonial.logo} alt={`${testimonial.organization} logo`} className="h-8 opacity-70" />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

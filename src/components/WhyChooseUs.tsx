import React from "react";
import { Award, Truck, ShieldCheck, Headphones, Package } from "lucide-react";

const USP_ITEMS = [
  {
    icon: <Package className="w-10 h-10" />,
    title: "Wide Range of Equipment",
    description:
      "From digital X-rays to advanced C-Arms, we offer a comprehensive product portfolio.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: "Certified Quality",
    description:
      "All our products meet stringent quality standards and are certified for clinical use.",
  },
  {
    icon: <Headphones className="w-10 h-10" />,
    title: "Expert Support",
    description:
      "We provide professional installation and dedicated after-sales service nationwide.",
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: "Competitive Pricing",
    description:
      "Access top-tier technology at affordable prices without compromising on quality.",
  },
  {
    icon: <Truck className="w-10 h-10" />,
    title: "Fast & Trusted Delivery",
    description:
      "Our efficient supply chain ensures timely delivery to your facility anywhere in India.",
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">
            Why Choose Libra Health Care?
          </h2>
          <p className="text-lg text-gray-600 mt-3">
            Your trusted partner for excellence in medical imaging.
          </p>
        </div>

        {/* First Row (3 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {USP_ITEMS.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className="group bg-primary-light text-center p-6 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-2xl hover:-translate-y-2 border-2 border-transparent hover:border-primary"
            >
              <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10 text-primary mb-5 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Second Row (2 items centered) */}
        <div className="flex flex-col sm:flex-row justify-center gap-8">
          {USP_ITEMS.slice(3).map((item, index) => (
            <div
              key={index}
              className="group bg-primary-light text-center p-6 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-2xl hover:-translate-y-2 border-2 border-transparent hover:border-primary w-full sm:w-80"
            >
              <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10 text-primary mb-5 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

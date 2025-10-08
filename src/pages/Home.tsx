import React from 'react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Products } from '../components/Products';
import { VisionMission } from '../components/VisionMission';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Certificates } from '../components/Certificates';
import { Testimonials } from '../components/Testimonials';
import { Gallery } from '../components/Gallery';
import { Contact } from '../components/Contact';
import { type Product } from '../../types';

interface HomePageProps {
  onProductSelect: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onProductSelect }) => {
  return (
    <>
      <Hero />
      <About />
      <Products onProductSelect={onProductSelect} />
      <WhyChooseUs />
      <VisionMission />
      <Certificates />
      <Testimonials />
      <Gallery />
      <Contact />
    </>
  );
};

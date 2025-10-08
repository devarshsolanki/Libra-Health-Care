
export interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  specs: {
    power: string;
    resolution: string;
    capacity: string;
  };
  features: string[];
  applications: string;
  brochureUrl: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  organization: string;
  logo: string;
}

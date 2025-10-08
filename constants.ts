
import { type Product, type Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Digital X-Ray Machine DX-500',
    category: 'X-Ray Machines',
    image: 'https://cdn.bimedis.com/search/aimage/standardm/270834',
    specs: {
      power: '50 kW',
      resolution: '5 lp/mm',
      capacity: '300 mA',
    },
    features: ['High-frequency generator', 'Flat-panel detector', 'DICOM 3.0 compatible', 'Motorized movements'],
    applications: 'General radiography, orthopedic, and trauma cases.',
    brochureUrl: '#',
  },
  {
    id: 2,
    name: 'Mobile C-Arm System CA-200',
    category: 'C-Arm X-Ray Systems',
    image: 'https://5.imimg.com/data5/SELLER/Default/2022/3/XB/PX/EP/38149380/mobile-c-arm-imaging-system-500x500.jpg',
    specs: {
      power: '5 kW',
      resolution: '4.5 lp/mm',
      capacity: '100 kV / 20 mA',
    },
    features: ['Compact and ergonomic design', 'High-resolution imaging', 'Pulsed fluoroscopy mode', 'Intuitive touchscreen'],
    applications: 'Surgery, orthopedics, urology, and interventional procedures.',
    brochureUrl: '#',
  },
  {
    id: 3,
    name: 'Panoramic OPG Machine OP-3D',
    category: 'OPG Machines',
    image: 'https://d17eythm3w95tp.cloudfront.net/media/52313/conversions/op-3d-pro-medium.jpeg',
    specs: {
      power: '1.5 kW',
      resolution: 'CBCT 75μm',
      capacity: '90 kV / 10 mA',
    },
    features: ['3D imaging capability', 'Low-dose radiation', 'Automatic patient positioning', 'Multiple imaging programs'],
    applications: 'Dental diagnostics, implantology, and orthodontic planning.',
    brochureUrl: '#',
  },
  {
    id: 4,
    name: 'Portable X-Ray Unit PX-10',
    category: 'X-Ray Machines',
    image: 'https://image.made-in-china.com/2f0j00bTzUAKBqhiuH/10-4-Inch-Touch-Screen-Portable-X-ray-Machine-with-Competitive-Price.webp',
    specs: {
      power: '2.4 kW',
      resolution: '4 lp/mm',
      capacity: '100 kV / 40 mA',
    },
    features: ['Lightweight and portable', 'Battery-powered operation', 'Wireless DR panel support', 'Simple user interface'],
    applications: 'Bedside radiography, emergency rooms, and veterinary use.',
    brochureUrl: '#',
  },
   {
    id: 5,
    name: 'Dental Imaging System DI-V2',
    category: 'Dental Imaging Equipment',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2BKowJL_mILRIYLzbYEpxKeSixqdfR20AqA&s',
    specs: {
      power: '70 kV',
      resolution: '20 lp/mm',
      capacity: 'Intraoral sensor',
    },
    features: ['High-resolution CMOS sensor', 'Ergonomic design for patient comfort', 'Direct USB connectivity', 'Advanced image processing software'],
    applications: 'Endodontics, periodontics, and cavity detection.',
    brochureUrl: '#',
  },
  {
    id: 6,
    name: 'Consumables & Accessories Kit',
    category: 'Accessories & Consumables',
    image: 'https://m.media-amazon.com/images/I/61ulzgBa5TL.jpg',
    specs: {
      power: 'N/A',
      resolution: 'N/A',
      capacity: 'Various',
    },
    features: ['Lead aprons', 'X-ray markers', 'Positioning aids', 'DR panel protectors', 'Cleaning supplies'],
    applications: 'General support and safety for all imaging departments.',
    brochureUrl: '#',
  },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        quote: "Libra Health Care's equipment has significantly improved our diagnostic accuracy. Their installation and support team are second to none.",
        author: "Dr. Anjali Verma",
        organization: "City Hospital, Delhi",
        logo: "https://picsum.photos/seed/logo1/150/50?grayscale"
    },
    {
        id: 2,
        quote: "The reliability and quality of the C-Arm we purchased have been exceptional. It was a pleasure working with Mr. Ashish and his professional team.",
        author: "Mr. Rajesh Kumar",
        organization: "OrthoCare Clinic, Gurgaon",
        logo: "https://cdn.bimedis.com/search/aimage/standardm/270834"
    },
    {
        id: 3,
        quote: "Competitive pricing and fast delivery made all the difference. We highly recommend Libra Health Care for any diagnostic center.",
        author: "Dr. Priya Singh",
        organization: "Capital Diagnostics",
        logo: "https://5.imimg.com/data5/SELLER/Default/2022/3/XB/PX/EP/38149380/mobile-c-arm-imaging-system-500x500.jpg"
    }
];

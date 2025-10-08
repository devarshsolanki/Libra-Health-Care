import React from "react";
import { Award, ShieldCheck, FileCheck, BadgeCheck } from "lucide-react"; // install lucide-react

const CertificateCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({
  icon,
  title,
  description,
}) => (
  <div className="bg-white shadow-md rounded-2xl p-6 w-64 text-center border border-gray-100 hover:shadow-xl transition-transform transform hover:scale-105">
    <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10 text-primary mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-primary-dark">{title}</h3>
    <p className="text-gray-600 text-sm mt-2">{description}</p>
  </div>
);

export const Certificates: React.FC = () => {
  return (
    <section id="certificates" className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark">Our Certifications & Approvals</h2>
          <p className="text-gray-600 mt-2">Committed to quality, compliance & trust.</p>
        </div>
        <div className="flex justify-center flex-wrap gap-8">
          <CertificateCard icon={<Award size={28} />} title="ISO 9001:2015" description="International Quality Certified" />
          <CertificateCard icon={<ShieldCheck size={28} />} title="GST" description="Registered Supplier in India" />
          <CertificateCard icon={<FileCheck size={28} />} title="MSME" description="Govt. of India Recognized" />
          <CertificateCard icon={<BadgeCheck size={28} />} title="AERB" description="Compliant Medical Products" />
        </div>
      </div>
    </section>
  );
};

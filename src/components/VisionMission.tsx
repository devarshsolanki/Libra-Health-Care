import React from "react";

export const VisionMission: React.FC = () => {
  return (
     <section className="relative overflow-hidden py-20 bg-gradient-to-r from-blue-700 to-blue-500 text-white"> 

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/free-vector/abstract-classic-blue-background-theme_23-2148415646.jpg')", // replace with your image
        }}
      ></div>   

      {/* Wave Overlay */}
      {/* <div className="absolute inset-0">
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#21aeeb" // semi-transparent wave overlay
            d="
              M0,300           
              Q300,100 600,200 
              T1200,150        
              Q1350,50 1440,0  
              L1440,320        
              L0,320 Z        
            "
          />
        </svg>
      </div> */}

      {/* Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="text-lg text-blue-100 max-w-md mx-auto leading-relaxed">
              "To be India’s most trusted partner in medical imaging, enabling
              better healthcare through technology and innovation."
            </p>
          </div>

          {/* Mission */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-lg text-blue-100 max-w-md mx-auto leading-relaxed">
              "To deliver advanced and reliable medical imaging solutions with a
              focus on affordability, exceptional service, and continuous
              innovation."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

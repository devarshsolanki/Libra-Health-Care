
import React from 'react';

const galleryImages = [
    { src: 'https://healthcare-in-europe.com/media/story_section_image/763/image-01-thumb-original.jpg', alt: 'C-Arm installation at a hospital' },
    { src: 'https://www.airtechniques.com/wp-content/uploads/2022/07/ClassicView_.jpg', alt: 'Client demo of a digital X-ray machine' },
    { src: 'https://solutionsfortomorrow.se/wp-content/uploads/2023/02/X-Ray-Unit-11.jpg', alt: 'Portable imaging solution in use' },
    { src: 'https://www.shutterstock.com/shutterstock/videos/3716492299/thumb/1.jpg?ip=x480', alt: 'OPG machine in a dental clinic' },
    { src: 'https://www.shutterstock.com/shutterstock/videos/3759812963/thumb/1.jpg?ip=x480', alt: 'Our team providing training' },
    { src: 'https://media.istockphoto.com/id/1015935018/photo/establishing-shot-of-technologically-advanced-operating-room-with-no-people-ready-for-surgery.jpg?s=612x612&w=0&k=20&c=Qlhxi_J-5xUmPWHs4qxKISF__Qf4T5yrpa_XEnkJAQE=', alt: 'State-of-the-art diagnostic center equipment' },
];

export const Gallery: React.FC = () => {
    return (
        <section id="gallery" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">Gallery & Installations</h2>
                    <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">See our equipment in action at various healthcare facilities.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {galleryImages.map((image, index) => (
                        <div key={index} className="overflow-hidden rounded-lg shadow-md group">
                            <img 
                                src={image.src} 
                                alt={image.alt} 
                                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

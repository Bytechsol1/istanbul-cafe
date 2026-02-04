import React from 'react';

const GallerySection: React.FC = () => {
  // Using seeds to get consistent "random" images
  const images = [
    { seed: 'kebab_plate', alt: 'Mixed Kebab Plate', span: 'col-span-1 md:col-span-2 row-span-2' },
    { seed: 'baklava', alt: 'Baklava Dessert', span: 'col-span-1' },
    { seed: 'turkish_tea', alt: 'Turkish Tea', span: 'col-span-1' },
    { seed: 'pide_bread', alt: 'Fresh Pide Bread', span: 'col-span-1' },
    { seed: 'meze_platter', alt: 'Meze Platter', span: 'col-span-1' },
  ];

  return (
    <section id="gallery" className="py-20 bg-sand">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-med-blue mb-4">Our Gallery</h2>
          <div className="h-1 w-24 bg-med-gold mx-auto rounded"></div>
          <p className="mt-4 text-gray-600 italic">A glimpse into our kitchen and atmosphere</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
          {images.map((img, index) => (
            <div key={index} className={`relative overflow-hidden rounded-xl shadow-lg group ${img.span}`}>
              <img 
                src={`https://picsum.photos/seed/${img.seed}/800/600`} 
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
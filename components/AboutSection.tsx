import React from 'react';
import { BUSINESS_INFO } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
          <div className="relative">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-med-gold rounded-lg z-0"></div>
            <img 
              src="https://picsum.photos/seed/istanbul_chef/600/400" 
              alt="Chef preparing food" 
              className="relative z-10 rounded-lg shadow-lg w-full object-cover h-[400px]"
            />
          </div>
        </div>
        
        <div className="w-full md:w-1/2">
          <h2 className="text-4xl font-serif font-bold text-med-blue mb-6">About Us</h2>
          <h3 className="text-xl text-med-gold font-bold mb-4">A Taste of Istanbul in Anchorage</h3>
          <p className="text-gray-600 leading-relaxed mb-6">
            Welcome to {BUSINESS_INFO.name}, where we bring the vibrant heritage and rich flavors of Turkish cuisine to Alaska. 
            Located in the heart of {BUSINESS_INFO.neighborhoods}, our kitchen is dedicated to authenticity.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            From our vertically roasted Doner Kebabs to our freshly prepared Mezes, every dish is crafted using traditional recipes 
            passed down through generations. We believe in using high-quality ingredients to create food that not only tastes good 
            but feels like home.
          </p>
          <div className="flex gap-4">
             <div className="text-center">
                <span className="block text-3xl font-bold text-med-blue">15+</span>
                <span className="text-sm text-gray-500">Years Experience</span>
             </div>
             <div className="w-px bg-gray-300 h-12"></div>
             <div className="text-center">
                <span className="block text-3xl font-bold text-med-blue">100%</span>
                <span className="text-sm text-gray-500">Halal Meat</span>
             </div>
             <div className="w-px bg-gray-300 h-12"></div>
             <div className="text-center">
                <span className="block text-3xl font-bold text-med-blue">4.5</span>
                <span className="text-sm text-gray-500">Star Rating</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
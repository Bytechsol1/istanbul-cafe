import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { MapPin, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[600px] w-full bg-slate-900 overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: 'url("https://picsum.photos/seed/istanbul_hero/1920/1080")' }}
      ></div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 tracking-wide shadow-black drop-shadow-lg">
          {BUSINESS_INFO.name}
        </h1>
        <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl drop-shadow-md">
          Authentic {BUSINESS_INFO.cuisine} Flavors in the Heart of Anchorage
        </p>
        
        <div className="flex flex-col md:flex-row gap-4">
          <a href="#menu" className="bg-med-gold hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg transform hover:scale-105">
            View Menu
          </a>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border-2 border-white hover:bg-white hover:text-med-blue text-white font-bold py-3 px-8 rounded-full transition duration-300"
          >
            Find Us
          </button>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center gap-6 text-sm md:text-base opacity-90">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-med-gold" />
            <span>{BUSINESS_INFO.address}</span>
          </div>
          <div className="hidden md:block text-med-gold">•</div>
          <div className="flex items-center gap-2">
            <Phone size={18} className="text-med-gold" />
            <span>{BUSINESS_INFO.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
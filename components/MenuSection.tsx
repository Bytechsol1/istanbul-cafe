import React from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuCategory } from '../types';

const MenuSection: React.FC = () => {
  // Group items by category
  const categories = Object.values(MenuCategory);
  
  return (
    <section id="menu" className="py-20 bg-sand">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-med-blue mb-4">Our Menu</h2>
          <div className="h-1 w-24 bg-med-gold mx-auto rounded"></div>
          <p className="mt-4 text-gray-600 italic">Experience the taste of tradition</p>
        </div>

        {categories.map((category) => {
          const items = MENU_ITEMS.filter(item => item.category === category);
          if (items.length === 0) return null;

          return (
            <div key={category} className="mb-16">
              <h3 className="text-2xl font-serif font-bold text-gray-800 mb-8 border-b-2 border-gray-200 pb-2 inline-block">
                {category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
                    <div className="h-48 overflow-hidden bg-gray-200">
                      <img 
                        src={`https://picsum.photos/seed/${item.imageSeed}/400/300`} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-gray-900">{item.name}</h4>
                        <span className="text-med-gold font-bold text-lg">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      <button className="mt-4 text-med-blue text-sm font-bold uppercase tracking-wide hover:text-med-gold transition">
                        Add to Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default MenuSection;
import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { Facebook, Instagram, Twitter, MapPin, Clock, Phone, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* About */}
        <div>
          <h3 className="text-2xl font-serif font-bold mb-6 text-med-gold">{BUSINESS_INFO.name}</h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            Serving authentic Mediterranean cuisine in {BUSINESS_INFO.neighborhoods}. 
            Join us for a culinary journey through the tastes of Istanbul.
          </p>
          <div className="flex gap-4">
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:text-med-gold transition"><Facebook size={20} /></a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:text-med-gold transition"><Instagram size={20} /></a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:text-med-gold transition"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">Contact Details</h4>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start gap-3">
              <MapPin className="text-med-gold shrink-0 mt-1" size={18} />
              <span>{BUSINESS_INFO.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-med-gold shrink-0" size={18} />
              <span>{BUSINESS_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Globe className="text-med-gold shrink-0" size={18} />
              <a href={BUSINESS_INFO.website} target="_blank" rel="noreferrer" className="hover:text-white transition truncate max-w-[200px]">
                {BUSINESS_INFO.website.replace('http://', '')}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">Opening Hours</h4>
          <div className="flex items-start gap-3 text-gray-300">
            <Clock className="text-med-gold shrink-0 mt-1" size={18} />
            <ul className="space-y-2">
              <li className="flex justify-between w-48"><span>Mon - Thu:</span> <span>11:00 AM - 9:00 PM</span></li>
              <li className="flex justify-between w-48"><span>Fri - Sat:</span> <span>11:00 AM - 10:00 PM</span></li>
              <li className="flex justify-between w-48"><span>Sunday:</span> <span>12:00 PM - 9:00 PM</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
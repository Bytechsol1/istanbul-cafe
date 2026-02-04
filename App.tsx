import React from 'react';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import ReviewSection from './components/ReviewSection';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-gray-50">
      {/* Navigation - Simple Overlay */}
      <nav className="absolute top-0 left-0 w-full z-20 px-6 py-6 flex justify-between items-center text-white">
        <div className="text-2xl font-serif font-bold tracking-wider drop-shadow-md">ISTANBUL CAFE</div>
        <div className="hidden md:flex gap-8 font-medium drop-shadow-md">
          <a href="#" className="hover:text-med-gold transition">Home</a>
          <a href="#about" className="hover:text-med-gold transition">About</a>
          <a href="#menu" className="hover:text-med-gold transition">Menu</a>
          <a href="#gallery" className="hover:text-med-gold transition">Gallery</a>
          <a href="#contact" className="hover:text-med-gold transition">Contact</a>
        </div>
      </nav>

      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ReviewSection />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;
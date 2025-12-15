import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-stone-50/90 backdrop-blur-md shadow-sm border-b border-stone-200 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="text-2xl font-serif font-bold tracking-tighter text-stone-900">
              Lumina.
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#collections" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Collections</a>
            <a href="#products" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Shop</a>
            <a href="#ai-consultant" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">AI Consultant</a>
            <a href="#about" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">About</a>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-stone-600 hover:text-stone-900 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-stone-600 hover:text-stone-900 transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">2</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-600 hover:text-stone-900 p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-stone-50 border-b border-stone-200 py-4 px-4 shadow-xl">
          <div className="flex flex-col space-y-4">
            <a href="#collections" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-stone-800">Collections</a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-stone-800">Shop</a>
            <a href="#ai-consultant" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-stone-800">AI Consultant</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-stone-800">About</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

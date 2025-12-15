import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-100 pt-20 pb-10 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="text-2xl font-serif font-bold tracking-tighter text-stone-900 block mb-6">
              Lumina.
            </a>
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              Crafting homes with intention. Sustainable materials, timeless design, and unparalleled comfort for the modern life.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-stone-900 mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-stone-500">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Living Room</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Bedroom</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Dining</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Lighting</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-stone-900 mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-stone-500">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-stone-900 mb-6">Newsletter</h4>
            <p className="text-sm text-stone-500 mb-4">Subscribe for latest arrivals and design inspiration.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-white border border-stone-300 px-4 py-3 text-sm focus:outline-none focus:border-stone-900 transition-colors"
              />
              <button className="bg-stone-900 text-white px-4 py-3 text-sm font-medium hover:bg-stone-800 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-400">
          <p>&copy; {new Date().getFullYear()} Lumina Interiors. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Designed with Gemini AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

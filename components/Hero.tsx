import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="space-y-8 z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] text-stone-900">
              Elevate your <br />
              <span className="italic text-stone-600">living space.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-md leading-relaxed">
              Curated furniture for the modern minimalist. Timeless designs that bring warmth and serenity to your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-stone-900 text-stone-50 font-medium hover:bg-stone-800 transition-colors group">
                Shop Collection
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-stone-300 text-stone-900 font-medium hover:bg-stone-100 transition-colors">
                View Lookbook
              </button>
            </div>
          </div>

          <div className="relative lg:h-[600px] w-full">
            <div className="absolute top-0 right-0 w-4/5 h-4/5 bg-stone-200 -z-10 rounded-bl-[100px]"></div>
            <img 
              src="https://picsum.photos/800/1000?grayscale" 
              alt="Minimalist Living Room" 
              className="w-full h-full object-cover object-center rounded-lg shadow-2xl"
            />
            
            {/* Float Badge */}
            <div className="absolute bottom-10 -left-6 bg-white p-6 shadow-xl max-w-xs hidden md:block">
              <p className="text-sm font-serif italic text-stone-500 mb-2">"The detail is not just a detail. It is the design."</p>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-900">— Charles Eames</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

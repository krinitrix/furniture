import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import AiInteriorConsultant from './components/AiInteriorConsultant';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />
      <main>
        <Hero />
        
        {/* Categories Marquee / Quick Links */}
        <section id="collections" className="border-y border-stone-200 py-12 bg-white overflow-hidden">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between md:justify-around text-stone-400 uppercase tracking-widest text-xs font-semibold">
                 <span className="hover:text-stone-900 cursor-pointer transition-colors">Scandinavian</span>
                 <span className="hover:text-stone-900 cursor-pointer transition-colors">Japandi</span>
                 <span className="hover:text-stone-900 cursor-pointer transition-colors">Mid-Century</span>
                 <span className="hidden sm:inline hover:text-stone-900 cursor-pointer transition-colors">Industrial</span>
                 <span className="hidden sm:inline hover:text-stone-900 cursor-pointer transition-colors">Contemporary</span>
              </div>
           </div>
        </section>

        <ProductShowcase />
        
        {/* Value Prop */}
        <section className="py-24 px-4 bg-stone-100">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6">
                    <h3 className="font-serif text-xl text-stone-900 mb-3">Sustainably Sourced</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">We prioritize eco-friendly materials and ethical manufacturing processes for every piece.</p>
                </div>
                <div className="p-6">
                    <h3 className="font-serif text-xl text-stone-900 mb-3">White Glove Delivery</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">Our team handles delivery and assembly, so you can enjoy your new space immediately.</p>
                </div>
                <div className="p-6">
                    <h3 className="font-serif text-xl text-stone-900 mb-3">5-Year Warranty</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">Quality you can trust. We stand behind our craftsmanship with comprehensive coverage.</p>
                </div>
            </div>
        </section>

        <AiInteriorConsultant />
      </main>
      <Footer />
    </div>
  );
}

export default App;

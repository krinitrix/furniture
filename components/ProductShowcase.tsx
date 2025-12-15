import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

const products: Product[] = [
  { id: 1, name: "The Cloud Sofa", price: 2499, category: "Living", image: "https://picsum.photos/600/600?random=1", isNew: true },
  { id: 2, name: "Eames Walnut Stool", price: 895, category: "Seating", image: "https://picsum.photos/600/600?random=2" },
  { id: 3, name: "Noguchi Table", price: 1250, category: "Tables", image: "https://picsum.photos/600/600?random=3" },
  { id: 4, name: "Akari Floor Lamp", price: 450, category: "Lighting", image: "https://picsum.photos/600/600?random=4" },
];

const ProductShowcase: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-serif text-stone-900 mb-2">Curated Arrivals</h2>
            <p className="text-stone-500">Handpicked pieces for the season.</p>
          </div>
          <a href="#" className="hidden md:block text-stone-900 font-medium border-b border-stone-900 pb-1 hover:text-stone-600 hover:border-stone-400 transition-all">View All Products</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden mb-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-stone-900 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">New</span>
                )}
                <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-stone-900 hover:text-white">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <h3 className="text-lg font-medium text-stone-900 group-hover:text-stone-600 transition-colors">{product.name}</h3>
              <p className="text-stone-500 text-sm mb-1">{product.category}</p>
              <p className="text-stone-900 font-semibold">${product.price}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
            <a href="#" className="text-stone-900 font-medium border-b border-stone-900 pb-1">View All Products</a>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;

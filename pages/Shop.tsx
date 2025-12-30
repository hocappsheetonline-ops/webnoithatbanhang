
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Sofas', 'Tables', 'Lighting', 'Office', 'Storage'];

  const filteredProducts = selectedCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div className="space-y-2">
          <h1 className="text-4xl lg:text-5xl font-black tracking-tight text-[#111418] dark:text-white">Explore our collection</h1>
          <p className="text-secondary dark:text-gray-400">Total {filteredProducts.length} items found in {selectedCategory}</p>
        </div>
        
        <div className="flex gap-2">
          <span className="text-sm font-bold text-secondary dark:text-gray-400 self-center mr-2">Sort by:</span>
          <select className="h-11 rounded-xl border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-sm font-bold focus:ring-primary focus:border-primary">
            <option>Recommended</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-10">
          <div className="space-y-4">
            <h3 className="font-black text-lg text-text-main dark:text-white">Categories</h3>
            <div className="flex flex-wrap lg:flex-col gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                    selectedCategory === cat 
                    ? 'border-primary bg-primary/5 text-primary font-bold' 
                    : 'border-gray-200 dark:border-gray-800 text-secondary hover:border-primary'
                  }`}
                >
                  <span className="text-sm">{cat}</span>
                  {selectedCategory === cat && <span className="material-symbols-outlined text-sm">check</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-black text-lg text-text-main dark:text-white">Price Range</h3>
            <div className="space-y-4">
              <input type="range" className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary" />
              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-secondary">0M₫</span>
                <span className="text-primary">20M₫</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-black text-lg text-text-main dark:text-white">Color Palette</h3>
            <div className="flex flex-wrap gap-3">
              {['#1a202c', '#718096', '#cbd5e0', '#2d3748', '#8b4513', '#ffffff'].map((color, i) => (
                <button 
                  key={i} 
                  className="size-8 rounded-full border-2 border-white dark:border-gray-800 shadow-sm transition-transform hover:scale-110"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Main Grid */}
        <div className="lg:col-span-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group flex flex-col bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden border border-transparent hover:border-gray-100 dark:hover:border-gray-800 hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 dark:bg-gray-900">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-full h-11 bg-white/95 dark:bg-black/95 backdrop-blur-md text-text-main dark:text-white font-black text-sm rounded-xl shadow-lg hover:bg-primary hover:text-white">
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-black text-text-main dark:text-white line-clamp-1 group-hover:text-primary transition-colors">{product.name}</h3>
                    <p className="text-sm text-secondary dark:text-gray-400">{product.category} • Modern Design</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-black text-primary">{(product.price / 1000000).toFixed(1)}M₫</p>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <span className="material-symbols-outlined text-sm fill-current">star</span>
                      <span className="text-xs font-bold text-secondary">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;

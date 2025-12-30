
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductDetailProps {
  onAddToCart: (product: Product, quantity: number, color: string, size: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-10">
      {/* Breadcrumbs */}
      <nav className="flex gap-2 text-sm font-bold text-secondary mb-10">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-text-main dark:text-white">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
            <img 
              src={product.gallery[activeImage] || product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.gallery.length > 0 ? product.gallery.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImage(i)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                  activeImage === i ? 'border-primary ring-4 ring-primary/10' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            )) : (
              <div className="aspect-square rounded-xl overflow-hidden border-2 border-primary ring-4 ring-primary/10">
                <img src={product.image} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
          
          <div className="hidden lg:block pt-12 space-y-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-text-main dark:text-white">Description</h3>
              <p className="text-lg text-secondary dark:text-gray-300 leading-relaxed">{product.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-12 border-t border-gray-100 dark:border-gray-800 pt-12">
              <div className="space-y-4">
                <h4 className="font-black text-text-main dark:text-white">Dimensions</h4>
                <p className="text-secondary dark:text-gray-400">{product.specs.dimensions}</p>
              </div>
              <div className="space-y-4">
                <h4 className="font-black text-text-main dark:text-white">Materials</h4>
                <p className="text-secondary dark:text-gray-400">{product.specs.material}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-black text-text-main dark:text-white leading-tight tracking-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex text-yellow-400">
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined fill-current">star</span>
                  <span className="material-symbols-outlined">star_half</span>
                </div>
                <span className="text-sm font-bold text-secondary">({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="flex items-end gap-4 border-b border-gray-100 dark:border-gray-800 pb-8">
              <span className="text-4xl font-black text-primary">{(product.price / 1000000).toFixed(1)}M₫</span>
              {product.oldPrice && (
                <>
                  <span className="text-xl text-secondary line-through mb-1">{(product.oldPrice / 1000000).toFixed(1)}M₫</span>
                  <span className="mb-1 text-xs font-black text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-widest">Save 15%</span>
                </>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-black text-sm uppercase tracking-widest text-secondary">Color: <span className="text-text-main dark:text-white">{selectedColor}</span></h3>
              <div className="flex gap-4">
                {product.colors.map(color => (
                  <button 
                    key={color} 
                    onClick={() => setSelectedColor(color)}
                    className={`size-10 rounded-full border-4 transition-all ${
                      selectedColor === color ? 'border-primary scale-110 shadow-lg' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color === 'Natural' ? '#e2e8f0' : color.toLowerCase().replace(' ', '') }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-black text-sm uppercase tracking-widest text-secondary">Size</h3>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 flex items-center justify-center rounded-xl border-2 font-bold transition-all ${
                      selectedSize === size ? 'border-primary bg-primary text-white' : 'border-gray-200 dark:border-gray-800 text-secondary hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <div className="flex items-center h-16 w-36 bg-background-light dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="flex-1 h-full flex items-center justify-center text-secondary hover:text-text-main"><span className="material-symbols-outlined">remove</span></button>
                <span className="flex-1 text-center font-black text-lg">{quantity}</span>
                <button onClick={() => setQuantity(q => q+1)} className="flex-1 h-full flex items-center justify-center text-secondary hover:text-text-main"><span className="material-symbols-outlined">add</span></button>
              </div>
              <button 
                onClick={() => onAddToCart(product, quantity, selectedColor, selectedSize)}
                className="flex-1 h-16 bg-primary hover:bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                <span className="material-symbols-outlined">shopping_bag</span>
                Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-100 dark:border-gray-800">
              {[
                { icon: 'local_shipping', label: 'Fast Shipping' },
                { icon: 'verified_user', label: '2 Year Warranty' },
                { icon: 'assignment_return', label: '30 Day Returns' },
                { icon: 'support_agent', label: '24/7 Support' }
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

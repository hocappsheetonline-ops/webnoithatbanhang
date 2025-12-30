
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, color: string, size: string, delta: number) => void;
  onRemove: (id: string, color: string, size: string) => void;
}

const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onRemove }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const vat = subtotal * 0.1;
  const total = subtotal + vat;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <span className="material-symbols-outlined text-8xl text-gray-200">shopping_cart</span>
        <h2 className="text-2xl font-black">Your cart is empty</h2>
        <Link to="/shop" className="bg-primary text-white font-black px-10 py-4 rounded-xl hover:bg-blue-600 transition-colors shadow-lg">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-10 lg:py-20">
      <div className="mb-12 space-y-2">
        <h1 className="text-4xl lg:text-5xl font-black text-text-main dark:text-white tracking-tight">Your Cart</h1>
        <p className="text-secondary dark:text-gray-400">Review your selected pieces ({items.length} items)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-8">
          <div className="overflow-hidden border border-gray-100 dark:border-gray-800 rounded-3xl bg-surface-light dark:bg-surface-dark shadow-sm">
            <table className="w-full">
              <thead className="hidden lg:table-header-group">
                <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                  <th className="px-8 py-6 text-left text-xs font-black uppercase tracking-widest text-secondary">Product</th>
                  <th className="px-8 py-6 text-left text-xs font-black uppercase tracking-widest text-secondary">Price</th>
                  <th className="px-8 py-6 text-left text-xs font-black uppercase tracking-widest text-secondary">Quantity</th>
                  <th className="px-8 py-6 text-right text-xs font-black uppercase tracking-widest text-secondary">Total</th>
                  <th className="px-4 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {items.map((item) => (
                  <tr key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}>
                    <td className="px-8 py-8">
                      <div className="flex gap-6 items-center">
                        <div className="size-24 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-black text-lg text-text-main dark:text-white line-clamp-1">{item.name}</h4>
                          <p className="text-xs font-bold text-secondary uppercase tracking-widest">
                            {item.selectedColor} | {item.selectedSize}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden lg:table-cell px-8 py-8">
                      <p className="font-bold text-text-main dark:text-gray-300">{(item.price / 1000000).toFixed(1)}M₫</p>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl w-32 overflow-hidden h-10">
                        <button onClick={() => onUpdateQuantity(item.id, item.selectedColor, item.selectedSize, -1)} className="flex-1 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><span className="material-symbols-outlined text-sm">remove</span></button>
                        <span className="flex-1 text-center font-black">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, item.selectedColor, item.selectedSize, 1)} className="flex-1 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><span className="material-symbols-outlined text-sm">add</span></button>
                      </div>
                    </td>
                    <td className="hidden lg:table-cell px-8 py-8 text-right">
                      <p className="font-black text-primary">{((item.price * item.quantity) / 1000000).toFixed(1)}M₫</p>
                    </td>
                    <td className="px-4 py-8 text-center">
                      <button onClick={() => onRemove(item.id, item.selectedColor, item.selectedSize)} className="text-secondary hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50">
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between items-center">
            <Link to="/shop" className="text-sm font-black text-primary hover:underline flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-32 space-y-8">
            <div className="bg-surface-light dark:bg-surface-dark rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
              <h3 className="text-2xl font-black">Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold text-secondary">
                  <span>Subtotal</span>
                  <span className="text-text-main dark:text-white">{(subtotal / 1000000).toFixed(1)}M₫</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-secondary">
                  <span>VAT (10%)</span>
                  <span className="text-text-main dark:text-white">{(vat / 1000000).toFixed(1)}M₫</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-green-600">
                  <span>Shipping</span>
                  <span>FREE</span>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-800 pt-4 flex justify-between">
                  <span className="text-lg font-black">Total</span>
                  <span className="text-2xl font-black text-primary">{(total / 1000000).toFixed(2)}M₫</span>
                </div>
              </div>
              
              <Link to="/checkout" className="w-full h-16 bg-primary hover:bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3">
                Checkout
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              
              <div className="flex flex-col items-center gap-2 pt-4">
                <div className="flex gap-4 text-secondary">
                  <span className="material-symbols-outlined">lock</span>
                  <span className="material-symbols-outlined">verified_user</span>
                </div>
                <p className="text-[10px] uppercase font-black tracking-widest text-secondary text-center">Secure checkout powered by FurnitureCo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

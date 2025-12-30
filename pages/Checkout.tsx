
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
}

const Checkout: React.FC<CheckoutProps> = ({ cart }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal * 1.1;

  const [step, setStep] = useState(1);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-12">
          {/* Progress */}
          <div className="flex items-center gap-4 text-sm font-bold text-secondary">
            <span className={step >= 1 ? 'text-primary' : ''}>Shipping</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className={step >= 2 ? 'text-primary' : ''}>Payment</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className={step >= 3 ? 'text-primary' : ''}>Review</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-black tracking-tight">Thanh toán</h1>

          {/* Form Sections */}
          <div className="space-y-8">
            <section className="p-8 bg-surface-light dark:bg-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
              <h2 className="text-xl font-black flex items-center gap-4">
                <span className="size-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm">1</span>
                Thông tin giao hàng
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-secondary">Họ và tên</label>
                  <input type="text" placeholder="Nguyễn Văn A" className="w-full h-14 rounded-xl border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 focus:ring-primary focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-secondary">Số điện thoại</label>
                  <input type="tel" placeholder="0901234567" className="w-full h-14 rounded-xl border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 focus:ring-primary focus:border-primary" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-secondary">Địa chỉ cụ thể</label>
                  <input type="text" placeholder="Số nhà, tên đường..." className="w-full h-14 rounded-xl border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 focus:ring-primary focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-secondary">Thành phố</label>
                  <select className="w-full h-14 rounded-xl border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 focus:ring-primary focus:border-primary">
                    <option>Hồ Chí Minh</option>
                    <option>Hà Nội</option>
                    <option>Đà Nẵng</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-secondary">Quận/Huyện</label>
                  <select className="w-full h-14 rounded-xl border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 focus:ring-primary focus:border-primary">
                    <option>Quận 1</option>
                    <option>Quận 7</option>
                    <option>Quận 10</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="p-8 bg-surface-light dark:bg-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
              <h2 className="text-xl font-black flex items-center gap-4">
                <span className="size-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm">2</span>
                Phương thức thanh toán
              </h2>
              <div className="space-y-4">
                <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-primary bg-primary/5 cursor-pointer">
                  <input type="radio" name="pay" checked className="text-primary focus:ring-primary" />
                  <span className="font-bold flex-1">Credit / Debit Card</span>
                  <div className="flex gap-2">
                    <span className="material-symbols-outlined text-secondary">credit_card</span>
                  </div>
                </label>
                <label className="flex items-center gap-4 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-primary transition-colors cursor-pointer">
                  <input type="radio" name="pay" className="text-primary focus:ring-primary" />
                  <span className="font-bold flex-1">Bank Transfer</span>
                  <span className="material-symbols-outlined text-secondary">account_balance</span>
                </label>
                <label className="flex items-center gap-4 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-primary transition-colors cursor-pointer">
                  <input type="radio" name="pay" className="text-primary focus:ring-primary" />
                  <span className="font-bold flex-1">COD</span>
                  <span className="material-symbols-outlined text-secondary">local_shipping</span>
                </label>
              </div>
            </section>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-32 space-y-8">
            <div className="bg-surface-light dark:bg-surface-dark rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
              <h3 className="text-2xl font-black">Order Summary</h3>
              <div className="max-h-[300px] overflow-y-auto space-y-6 pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="size-16 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                      <img src={item.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-secondary">{item.selectedColor} x {item.quantity}</p>
                    </div>
                    <p className="font-black text-sm">{(item.price * item.quantity / 1000000).toFixed(1)}M₫</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 dark:border-gray-800 pt-6 space-y-4">
                <div className="flex justify-between text-lg font-black">
                  <span>Tổng cộng</span>
                  <span className="text-2xl text-primary">{(total / 1000000).toFixed(2)}M₫</span>
                </div>
              </div>
              <button className="w-full h-16 bg-primary hover:bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
                Hoàn tất đơn hàng
                <span className="material-symbols-outlined">verified</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;


import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer class="bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 px-6 lg:px-20">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div class="flex flex-col gap-6">
          <div class="flex items-center gap-3 text-primary">
            <div class="size-6 flex items-center justify-center bg-primary rounded text-white">
              <span class="material-symbols-outlined text-sm">chair</span>
            </div>
            <span class="font-bold text-lg text-text-main dark:text-white">FurnitureCo</span>
          </div>
          <p class="text-secondary dark:text-gray-400 text-sm leading-relaxed">
            Crafting high-quality, sustainable furniture for modern living spaces. Designed for comfort, styled for life.
          </p>
          <div class="flex gap-4">
            <a href="#" class="text-secondary hover:text-primary transition-colors">FB</a>
            <a href="#" class="text-secondary hover:text-primary transition-colors">IG</a>
            <a href="#" class="text-secondary hover:text-primary transition-colors">TW</a>
          </div>
        </div>

        <div class="flex flex-col gap-4">
          <h4 class="font-bold text-text-main dark:text-white">Shop</h4>
          <Link to="/shop" class="text-sm text-secondary hover:text-primary transition-colors">Living Room</Link>
          <Link to="/shop" class="text-sm text-secondary hover:text-primary transition-colors">Bedroom</Link>
          <Link to="/shop" class="text-sm text-secondary hover:text-primary transition-colors">Dining</Link>
          <Link to="/shop" class="text-sm text-secondary hover:text-primary transition-colors">Office</Link>
        </div>

        <div class="flex flex-col gap-4">
          <h4 class="font-bold text-text-main dark:text-white">Support</h4>
          <a href="#" class="text-sm text-secondary hover:text-primary transition-colors">Help Center</a>
          <a href="#" class="text-sm text-secondary hover:text-primary transition-colors">Shipping & Returns</a>
          <a href="#" class="text-sm text-secondary hover:text-primary transition-colors">Warranty</a>
          <a href="#" class="text-sm text-secondary hover:text-primary transition-colors">Contact Us</a>
        </div>

        <div class="flex flex-col gap-6">
          <h4 class="font-bold text-text-main dark:text-white">Newsletter</h4>
          <p class="text-sm text-secondary dark:text-gray-400">Subscribe for design tips and exclusive deals.</p>
          <div class="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              class="flex-1 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800 text-sm px-4 focus:ring-1 focus:ring-primary focus:border-primary"
            />
            <button class="bg-primary text-white font-bold px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">Join</button>
          </div>
        </div>
      </div>

      <div class="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary dark:text-gray-500">
        <p>© 2024 FurnitureCo. All rights reserved.</p>
        <div class="flex gap-8">
          <a href="#" class="hover:text-primary">Privacy Policy</a>
          <a href="#" class="hover:text-primary">Terms of Service</a>
          <a href="#" class="hover:text-primary">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

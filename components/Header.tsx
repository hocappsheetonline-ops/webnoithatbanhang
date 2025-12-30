
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  cartCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, darkMode, onToggleDarkMode }) => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 bg-white dark:bg-[#101922] px-6 lg:px-20 py-3 shadow-sm backdrop-blur-md bg-opacity-95 dark:bg-opacity-95">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-3 text-primary">
          <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
            <span className="material-symbols-outlined">chair</span>
          </div>
          <h2 className="text-[#111418] dark:text-white text-xl font-extrabold leading-tight tracking-tight hidden sm:block">FurnitureCo</h2>
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.path ? 'text-primary' : 'text-secondary dark:text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <label className="hidden md:flex items-center h-10 min-w-40 max-w-64 bg-background-light dark:bg-gray-800 rounded-lg px-4 gap-2">
          <span className="material-symbols-outlined text-secondary dark:text-gray-400">search</span>
          <input 
            className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-secondary dark:placeholder:text-gray-500" 
            placeholder="Search furniture..."
          />
        </label>
        
        <button 
          onClick={onToggleDarkMode}
          className="size-10 flex items-center justify-center rounded-lg bg-background-light dark:bg-gray-800 text-secondary dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          <span className="material-symbols-outlined">{darkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>

        <Link to="/cart" className="relative size-10 flex items-center justify-center rounded-lg bg-background-light dark:bg-gray-800 text-secondary dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <span className="material-symbols-outlined">shopping_cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-lg">
              {cartCount}
            </span>
          )}
        </Link>

        <button className="hidden sm:flex size-10 items-center justify-center rounded-lg bg-background-light dark:bg-gray-800 text-secondary dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <span className="material-symbols-outlined">person</span>
        </button>
      </div>
    </header>
  );
};

export default Header;

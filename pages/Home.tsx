
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-[1440px] px-6 lg:px-20 py-10">
        <div className="relative min-h-[500px] lg:min-h-[640px] flex flex-col justify-end p-8 lg:p-20 rounded-2xl overflow-hidden">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZTlRdXoGIcn0x2pCBv9q0M21DjsnBSfxP2KzQgd_twh86qzjwFwaFnEiDPgAnC5CcHY7jXparJ7-N_eKKRnaBJvhRKhAqlJlDqKwMxtc3CjVnXBmD7PSyXOZamsespeKEWCgSDsVfjKXzaTl-msEU79-VEqrZKnu4i_adE7pFOSbKW8VTDlRwuo94_CEIlXIoEUXnPv3pDUlddHQ6XGq1lr6ZPVWB8jfb6MwrH6ancVgaCwBhMccACz63jmejwdHkvP0SbCaeN7cb" 
            alt="Hero Interior" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          <div className="relative z-10 max-w-2xl space-y-6">
            <h1 className="text-4xl lg:text-7xl font-black text-white leading-tight tracking-tight">
              Elevate Your Living Space
            </h1>
            <p className="text-lg lg:text-xl text-gray-200 max-w-lg">
              Discover our new autumn collection featuring sustainable wood and cozy textures designed for modern life.
            </p>
            <Link 
              to="/shop" 
              className="inline-flex items-center justify-center h-14 px-10 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl transition-all shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
            >
              Shop the Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="w-full max-w-[1440px] px-6 lg:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: 'local_shipping', title: 'Free Shipping', text: 'On orders over 5M₫' },
            { icon: 'support_agent', title: '24/7 Support', text: 'Always here to help' },
            { icon: 'verified', title: '2-Year Warranty', text: 'Quality guaranteed' }
          ].map((signal) => (
            <div key={signal.title} className="flex items-center gap-6 p-8 bg-surface-light dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-transform hover:scale-[1.02]">
              <div className="size-14 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">{signal.icon}</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-[#111418] dark:text-white">{signal.title}</h3>
                <p className="text-sm text-secondary dark:text-gray-400">{signal.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="w-full max-w-[1440px] px-6 lg:px-20 py-16">
        <div className="flex items-end justify-between mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-text-main dark:text-white">Shop by Category</h2>
            <p className="text-secondary dark:text-gray-400">Transform every room in your house</p>
          </div>
          <Link to="/shop" className="text-primary font-bold hover:underline flex items-center gap-2">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Sofas', image: 'https://picsum.photos/seed/sofa/600/800' },
            { name: 'Tables', image: 'https://picsum.photos/seed/table/600/800' },
            { name: 'Lighting', image: 'https://picsum.photos/seed/lamp/600/800' },
            { name: 'Office', image: 'https://picsum.photos/seed/office/600/800' }
          ].map((cat) => (
            <Link key={cat.name} to="/shop" className="group relative aspect-[3/4] rounded-2xl overflow-hidden">
              <img src={cat.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-bold text-white">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="w-full max-w-[1440px] px-6 lg:px-20 py-16 bg-background-light dark:bg-surface-dark/50">
        <div className="mb-10 text-center space-y-2">
          <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-text-main dark:text-white">New Arrivals</h2>
          <p className="text-secondary dark:text-gray-400">Freshly crafted pieces for your home</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="group space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <button className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full shadow-md text-secondary hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined text-xl">favorite</span>
                </button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-[#111418] dark:text-white group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="font-black text-primary">{(product.price / 1000000).toFixed(1)}M₫</p>
                </div>
                <p className="text-sm text-secondary dark:text-gray-400">{product.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

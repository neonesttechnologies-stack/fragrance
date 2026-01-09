import React, { useState, useEffect } from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  cartCount: number;
  onCategoryChange: (category: string) => void;
  onOpenCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, cartCount, onCategoryChange, onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Niche', target: 'collection', category: 'Unisex' },
    { label: 'Men', target: 'collection', category: 'Men' },
    { label: 'Women', target: 'collection', category: 'Women' },
    { label: 'Deals', target: 'collection', category: 'Sale' },
  ];

  const handleNavClick = (e: React.MouseEvent, target: string, category: string) => {
    e.preventDefault();
    onCategoryChange(category);
    if (currentView !== ViewState.HOME) {
      onViewChange(ViewState.HOME);
    }
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = () => {
    onCategoryChange('All');
    if (currentView !== ViewState.HOME) {
      onViewChange(ViewState.HOME);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const textColor = isScrolled || currentView === ViewState.PROPOSAL ? 'text-dark-900' : 'text-white';
  const borderColor = isScrolled || currentView === ViewState.PROPOSAL ? 'border-dark-900' : 'border-white';
  const bgClass = isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-md py-3 top-0' : 'bg-transparent py-6 top-[40px]';
  const placeholderColor = isScrolled ? 'placeholder-gray-400 text-dark-900' : 'placeholder-white/60 text-white';
  const searchBorderColor = isScrolled ? 'border-gray-200' : 'border-white/30';

  return (
    <header className={`fixed w-full z-40 transition-all duration-500 ease-out ${bgClass}`}>
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo Area - Professional Redesign */}
        <div className="flex items-center justify-between w-full md:w-auto">
           <div 
            className="cursor-pointer group flex items-center gap-4"
            onClick={handleLogoClick}
          >
            {/* Monogram Icon */}
            <div className={`relative w-12 h-12 flex items-center justify-center border border-current rounded-full transition-all duration-500 ${borderColor} group-hover:border-gold-500 group-hover:shadow-glow`}>
              <div className={`absolute inset-0 rounded-full border border-current opacity-20 scale-110 transition-transform duration-700 group-hover:scale-125 ${borderColor}`}></div>
              <span className={`font-serif text-2xl italic font-bold pb-1 pr-1 transition-colors duration-300 ${textColor} group-hover:text-gold-500`}>F</span>
              <div className="absolute top-0 right-0 w-2 h-2 bg-gold-500 rounded-full animate-pulse"></div>
            </div>

            {/* Typography */}
            <div className="flex flex-col justify-center">
              <h1 className={`font-serif text-2xl font-bold tracking-[0.05em] leading-none transition-colors duration-300 ${textColor}`}>
                FRAGRANCE
              </h1>
              <div className="flex items-center gap-3 mt-1.5">
                <div className={`h-[1px] w-4 bg-gold-500 transition-all duration-500 group-hover:w-8`}></div>
                <span className={`text-[10px] uppercase tracking-[0.25em] font-medium transition-colors duration-300 ${isScrolled ? 'text-gray-500' : 'text-white/80'}`}>
                  Online Shops
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar (MaxAroma Style) */}
        <div className="hidden md:flex flex-1 max-w-lg mx-12 relative group/search">
          <input 
            type="text"
            placeholder="Search for brands, products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full bg-transparent border-b ${searchBorderColor} py-2.5 pl-0 pr-10 focus:outline-none focus:border-gold-500 transition-all duration-300 text-sm font-light tracking-wide ${placeholderColor}`}
          />
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`absolute right-0 top-2.5 w-5 h-5 transition-colors duration-300 group-hover/search:text-gold-500 ${isScrolled ? 'text-gray-400' : 'text-white/70'}`}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>

        {/* Actions & Nav */}
        <div className="flex items-center space-x-8">
          <nav className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={`#${item.target}`}
                onClick={(e) => handleNavClick(e, item.target, item.category)}
                className={`relative text-xs font-bold uppercase tracking-widest hover:text-gold-500 transition-colors py-2 group/nav ${textColor}`}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover/nav:w-full"></span>
              </a>
            ))}
          </nav>

          <div className={`h-5 w-px opacity-20 hidden lg:block ${isScrolled ? 'bg-dark-900' : 'bg-white'}`}></div>

          <div className="flex items-center gap-5">
             {/* Account */}
             <button className={`hidden sm:block group/icon ${textColor}`}>
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-6 h-6 group-hover/icon:text-gold-500 transition-colors group-hover/icon:scale-110 duration-300">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
               </svg>
             </button>

             {/* Wishlist */}
             <button className={`hidden sm:block group/icon ${textColor}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-6 h-6 group-hover/icon:text-gold-500 transition-colors group-hover/icon:scale-110 duration-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
             </button>

             {/* Cart */}
             <button 
              className={`relative group/icon ${textColor}`}
              onClick={onOpenCart} 
             >
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-6 h-6 group-hover/icon:text-gold-500 transition-colors group-hover/icon:scale-110 duration-300">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
               </svg>
               {cartCount > 0 && (
                 <span className="absolute -top-1.5 -right-1.5 bg-gold-500 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-md animate-bounce border border-white">
                   {cartCount}
                 </span>
               )}
             </button>

             {/* Proposal Button - Enhanced */}
             <button 
              onClick={() => onViewChange(ViewState.PROPOSAL)}
              className={`hidden md:block ml-2 px-5 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 hover:shadow-lg ${
                currentView === ViewState.PROPOSAL 
                ? 'bg-gold-500 border-gold-500 text-white' 
                : isScrolled 
                  ? 'border-dark-900 text-dark-900 hover:bg-dark-900 hover:text-white' 
                  : 'border-white text-white hover:bg-white hover:text-dark-900'
              }`}
            >
              Proposal
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
import React from 'react';

const TopBar: React.FC = () => {
  return (
    <div className="bg-dark-900 text-white py-2.5 px-6 text-[10px] md:text-xs font-medium tracking-widest uppercase flex justify-between items-center z-50 relative border-b border-gray-800">
      <div className="hidden md:flex gap-6 text-gray-400">
        <span className="hover:text-white cursor-pointer transition-colors">US / USD $</span>
        <span className="hover:text-white cursor-pointer transition-colors">English</span>
      </div>
      <div className="flex-1 text-center">
        <span className="animate-pulse text-gold-500 font-bold">LIMITED TIME:</span> FREE SHIPPING ON ALL ORDERS OVER $120 | CODE: <span className="text-gold-500 font-bold">LUX20</span>
      </div>
      <div className="hidden md:flex gap-6 text-gray-400">
        <span className="hover:text-white cursor-pointer transition-colors">Track Order</span>
        <span className="hover:text-white cursor-pointer transition-colors">My Account</span>
      </div>
    </div>
  );
};

export default TopBar;
import React, { useState } from 'react';

interface FooterProps {
  onSubscribe: (email: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onSubscribe }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (email) {
      onSubscribe(email);
      setEmail('');
    }
  };

  return (
    <footer className="bg-dark-900 text-white pt-24 pb-12 border-t border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="font-serif text-3xl font-bold mb-8">
              FRAGRANCE<span className="text-gold-500">OS</span>
            </h2>
            <p className="text-gray-400 text-sm leading-7 mb-8 font-light">
              Your premier destination for luxury niche fragrances. 
              Authenticity guaranteed. <br/>Worldwide shipping.
            </p>
            <div className="flex space-x-4">
               {/* Social Icons Mockup */}
               {['F', 'I', 'T'].map((social) => (
                 <div key={social} className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-colors cursor-pointer text-gray-400 hover:text-white font-serif italic rounded-full">
                   {social}
                 </div>
               ))}
            </div>
          </div>

          {/* Links */}
          <div className="col-span-1">
            <h4 className="text-white text-xs font-bold uppercase tracking-luxury mb-8">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Women's Perfume</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Men's Cologne</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Unisex</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Gift Sets</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">New Arrivals</li>
            </ul>
          </div>

           <div className="col-span-1">
            <h4 className="text-white text-xs font-bold uppercase tracking-luxury mb-8">Support</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Order Status</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Shipping Policy</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Returns & Exchanges</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">FAQ</li>
              <li className="hover:text-gold-500 cursor-pointer transition-colors transform hover:translate-x-1 duration-300">Contact Us</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h4 className="text-white text-xs font-bold uppercase tracking-luxury mb-8">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-6 font-light">Subscribe for exclusive offers and updates.</p>
            <div className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-b border-gray-700 text-white px-0 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors placeholder-gray-600"
              />
              <button 
                onClick={handleSubmit}
                className="self-start text-xs font-bold uppercase tracking-luxury text-white hover:text-gold-500 transition-colors"
              >
                Subscribe →
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest">
          <p>&copy; 2024 Fragrance Online Shops. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { generateMarketingCopy } from '../services/geminiService';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  const [aiDescription, setAiDescription] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product && isOpen) {
      const fetchDesc = async () => {
        setLoading(true);
        const desc = await generateMarketingCopy(product.name, product.brand);
        setAiDescription(desc);
        setLoading(false);
      };
      fetchDesc();
    } else {
      setAiDescription('');
    }
  }, [product, isOpen]);

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-fade-in-up max-h-[90vh] md:max-h-[600px]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-dark-900 hover:text-white transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left: Image */}
        <div className="w-full md:w-1/2 h-64 md:h-auto bg-gray-50 relative">
           <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
           <div className="absolute bottom-4 left-4">
              {product.isNew && <span className="bg-dark-900 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full mr-2">New Arrival</span>}
              {product.isSale && <span className="bg-red-700 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full">Best Value</span>}
           </div>
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col overflow-y-auto">
          <div className="mb-auto">
            <span className="text-gold-500 font-bold text-xs uppercase tracking-luxury mb-2 block">{product.brand}</span>
            <h2 className="font-serif text-3xl md:text-4xl text-dark-900 mb-4">{product.name}</h2>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl font-medium text-dark-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
              <div className="flex text-gold-500 text-sm ml-auto">
                {'★'.repeat(Math.floor(product.rating))}
                <span className="text-gray-300">{'★'.repeat(5 - Math.floor(product.rating))}</span>
                <span className="text-gray-400 ml-2 text-xs">({product.rating})</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h4 className="font-bold text-xs uppercase tracking-widest text-dark-900">Description</h4>
              {loading ? (
                <div className="space-y-2 animate-pulse">
                  <div className="h-2 bg-gray-200 rounded w-full"></div>
                  <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                  <div className="h-2 bg-gray-200 rounded w-4/6"></div>
                </div>
              ) : (
                <p className="text-gray-600 font-light leading-relaxed italic border-l-2 border-gold-500 pl-4">
                  "{aiDescription}"
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <button 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full py-4 bg-dark-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-gold-500 transition-colors rounded-xl shadow-xl shadow-dark-900/10 flex items-center justify-center gap-3"
            >
              Add To Cart
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
            </button>
            <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest">
              Free Shipping & Returns
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
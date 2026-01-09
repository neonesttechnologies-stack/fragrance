import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);

  // Vital fix: Update image source when the product prop changes (e.g. filtering)
  useEffect(() => {
    setImgSrc(product.image);
  }, [product.image]);

  const handleImageError = () => {
    // Fallback to a reliable high-quality luxury texture if specific image fails
    setImgSrc('https://images.unsplash.com/photo-1550525811-e5869dd03032?auto=format&fit=crop&w=800&q=80');
  };

  return (
    <div 
      className="group relative flex flex-col cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onQuickView(product)}
    >
      {/* Image Area */}
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-light-50 mb-4 border border-transparent group-hover:border-gray-100 transition-colors duration-300">
        
        {/* Badges - Floating top left */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-dark-900 text-white text-[9px] font-bold uppercase px-3 py-1 tracking-widest shadow-sm">
              New
            </span>
          )}
          {product.isSale && (
            <span className="bg-red-700 text-white text-[9px] font-bold uppercase px-3 py-1 tracking-widest shadow-sm">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist Button - Hidden until hover */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className={`absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 ${isHovered || isWishlisted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'} ${isWishlisted ? 'text-red-500' : 'text-dark-900 hover:text-gold-500'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill={isWishlisted ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>

        {/* Main Image with Error Handling */}
        <img 
          src={imgSrc} 
          alt={product.name}
          onError={handleImageError}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-[1.5s] ease-out ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        
        {/* Quick Add Button - Floating centered on hover */}
        <div className={`absolute bottom-4 left-0 w-full flex justify-center transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
           <button 
             onClick={(e) => {
               e.stopPropagation();
               onAddToCart(product);
             }}
             className="bg-white text-dark-900 px-6 py-3 shadow-lg flex items-center gap-2 hover:bg-dark-900 hover:text-white transition-colors duration-300 group/btn"
           >
             <span className="text-[10px] font-bold uppercase tracking-widest">Quick Add</span>
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
               <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
             </svg>
           </button>
        </div>
      </div>

      {/* Product Info - Minimalist & Prominent */}
      <div className="text-center px-2 group-hover:-translate-y-1 transition-transform duration-300">
        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5">{product.brand}</p>
        
        {/* Made name larger and more prominent */}
        <h3 className="font-serif text-xl text-dark-900 mb-2 group-hover:text-gold-600 transition-colors leading-snug">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-center gap-2.5">
          {product.isSale ? (
            <>
              {/* Distinct Sale Styling */}
              <span className="text-red-700 font-bold text-base">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-xs font-normal">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </>
          ) : (
            <span className="text-dark-900 font-medium text-base">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
import React from 'react';
import { Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Product[];
  onRemoveItem: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, onRemoveItem }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-dark-900/50 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-serif text-2xl text-dark-900">Your Selection</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <span className="text-4xl">🧴</span>
                <p className="text-gray-400 font-light">Your collection is empty.</p>
                <button onClick={onClose} className="text-gold-500 text-xs font-bold uppercase tracking-widest border-b border-gold-500 pb-1">Start Shopping</button>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex gap-4 animate-fade-in-up">
                  <div className="w-20 h-24 bg-gray-50 flex-shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">{item.brand}</span>
                      <h4 className="font-serif text-dark-900">{item.name}</h4>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="font-medium text-dark-900">${item.price.toFixed(2)}</span>
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="text-gray-400 text-xs hover:text-red-500 transition-colors underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-gray-50 border-t border-gray-100">
              <div className="flex justify-between mb-4 text-dark-900">
                <span className="font-medium">Subtotal</span>
                <span className="font-bold font-serif text-xl">${total.toFixed(2)}</span>
              </div>
              <p className="text-gray-400 text-xs mb-6">Shipping & taxes calculated at checkout.</p>
              <button className="w-full py-4 bg-dark-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-gold-500 transition-colors shadow-lg">
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
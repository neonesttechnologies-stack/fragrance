import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TopBar from './components/TopBar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import Toast from './components/Toast';
import ProposalSection from './components/ProposalSection';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import CartDrawer from './components/CartDrawer';
import { ViewState, Product } from './types';
import { MOCK_PRODUCTS } from './constants';

const CATEGORIES = [
  { name: 'Niche', image: 'https://images.unsplash.com/photo-1595867355038-768a4192667d?auto=format&fit=crop&w=400&q=80', count: '150+' },
  { name: 'Designer', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=80', count: '300+' },
  { name: 'Men', image: 'https://images.unsplash.com/photo-1523293188086-b469b923f55b?auto=format&fit=crop&w=400&q=80', count: '200+' },
  { name: 'Women', image: 'https://images.unsplash.com/photo-1594035910387-fea4779426e9?auto=format&fit=crop&w=400&q=80', count: '250+' },
  { name: 'Gifts', image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&q=80', count: '50+' },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Real cart state management
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [toast, setToast] = useState<{ message: string; isVisible: boolean }>({ message: '', isVisible: false });
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'All' | 'New' | 'Sale' | 'Best'>('All');

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => [...prev, product]);
    showToast(`Added ${product.name} to cart`);
    setIsCartOpen(true); // Open cart on add
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => {
      const idx = prev.findIndex(item => item.id === id);
      if (idx === -1) return prev;
      const newCart = [...prev];
      newCart.splice(idx, 1);
      return newCart;
    });
  };

  const handleSubscribe = (email: string) => {
    showToast(`Subscribed with ${email}`);
  };

  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
  };

  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS;
    if (activeCategory !== 'All') {
      result = result.filter(product => {
        if (activeCategory === 'Women') return product.category === 'Women' || product.category === 'Unisex';
        if (activeCategory === 'Men') return product.category === 'Men' || product.category === 'Unisex';
        if (activeCategory === 'Sale') return product.isSale;
        if (activeCategory === 'Unisex') return product.category === 'Unisex';
        return true;
      });
    }
    if (activeTab === 'New') {
      result = result.filter(p => p.isNew);
    } else if (activeTab === 'Sale') {
      result = result.filter(p => p.isSale);
    } else if (activeTab === 'Best') {
      result = result.filter(p => p.rating >= 4.8);
    }
    return result;
  }, [activeCategory, activeTab]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-dark-900 bg-white">
      <TopBar />
      <Header 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        cartCount={cartItems.length}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setActiveTab('All');
        }}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <ProductModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />

      <Toast 
        message={toast.message} 
        isVisible={toast.isVisible} 
        onClose={() => setToast({ ...toast, isVisible: false })}
      />

      {/* AI Assistant */}
      <Chatbot />

      {currentView === ViewState.HOME ? (
        <main className="flex-grow">
          <div id="home">
            <Hero />
          </div>
          
          {/* Shop By Category - Instagram Stories Style */}
          <section className="py-20 bg-white">
             <div className="container mx-auto px-6 md:px-12">
               <div className="text-center mb-12">
                 <h3 className="font-serif text-3xl text-dark-900 mb-2">Shop by Category</h3>
                 <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
               </div>
               
               <div className="flex justify-center gap-8 md:gap-16 overflow-x-auto pb-6 scrollbar-hide">
                 {CATEGORIES.map((cat, idx) => (
                   <div key={idx} className="flex flex-col items-center gap-3 cursor-pointer group min-w-[80px]">
                     <div className="w-20 h-20 md:w-28 md:h-28 rounded-full p-[2px] border-2 border-transparent group-hover:border-gold-500 transition-all duration-300">
                       <div className="w-full h-full rounded-full overflow-hidden border border-gray-100 shadow-md">
                          <img 
                            src={cat.image} 
                            alt={cat.name} 
                            onError={(e) => {
                                // Fallback image if specific one fails
                                e.currentTarget.src = "https://images.unsplash.com/photo-1550525811-e5869dd03032?auto=format&fit=crop&w=400&q=80";
                            }}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          />
                       </div>
                     </div>
                     <h4 className="font-bold text-xs uppercase tracking-widest text-dark-900 group-hover:text-gold-500 transition-colors">{cat.name}</h4>
                   </div>
                 ))}
               </div>
             </div>
          </section>

          {/* Featured Collection */}
          <section id="collection" className="py-24 bg-light-50 scroll-mt-20">
            <div className="container mx-auto px-6 md:px-12">
              
              <div className="flex flex-col items-center mb-16 space-y-8">
                 <h2 className="font-serif text-4xl md:text-5xl text-dark-900 text-center">
                    {activeCategory === 'All' ? 'Curated Selection' : `${activeCategory} Collection`}
                 </h2>
                 
                 {/* Minimalist Tabs */}
                 <div className="flex border-b border-gray-200 w-full md:w-auto overflow-x-auto">
                   {['All', 'New', 'Best', 'Sale'].map((tab) => (
                     <button 
                       key={tab}
                       onClick={() => setActiveTab(tab as any)}
                       className={`px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 relative whitespace-nowrap ${
                         activeTab === tab 
                         ? 'text-dark-900' 
                         : 'text-gray-400 hover:text-dark-900'
                       }`}
                     >
                       {tab === 'Best' ? 'Best Sellers' : tab === 'New' ? 'New Arrivals' : tab}
                       {activeTab === tab && (
                         <div className="absolute bottom-0 left-0 w-full h-0.5 bg-dark-900 animate-fade-in"></div>
                       )}
                     </button>
                   ))}
                 </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onQuickView={handleQuickView}
                      onAddToCart={handleAddToCart}
                    />
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-gray-400 font-serif italic text-xl">No products match your refinement.</p>
                    <button onClick={() => setActiveTab('All')} className="mt-4 text-dark-900 border-b border-dark-900 pb-0.5 text-xs font-bold uppercase tracking-widest hover:text-gold-500 hover:border-gold-500 transition-colors">Clear Filters</button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Brand Spotlight - Parallax */}
          <section id="membership" className="py-40 relative bg-fixed bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595867355038-768a4192667d?auto=format&fit=crop&w=1920&q=80')" }}>
             <div className="absolute inset-0 bg-dark-900/60"></div>
             <div className="container mx-auto px-6 relative z-10 text-center text-white">
                <span className="block text-gold-400 text-xs font-bold uppercase tracking-[0.3em] mb-6">Maison Francis Kurkdjian</span>
                <h2 className="font-serif text-5xl md:text-7xl mb-8">The Art of Scent</h2>
                <p className="max-w-xl mx-auto text-lg text-gray-200 font-light mb-12 leading-relaxed">
                   Experience the epitome of French luxury perfumery. A collection that transcends time and trends.
                </p>
                <button className="px-12 py-4 bg-white text-dark-900 text-xs font-bold uppercase tracking-widest hover:bg-gold-500 hover:text-white transition-all duration-300">
                  Discover The House
                </button>
             </div>
          </section>
        </main>
      ) : (
        <ProposalSection />
      )}

      <Footer onSubscribe={handleSubscribe} />
    </div>
  );
};

export default App;
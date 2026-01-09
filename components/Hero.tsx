import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[95vh] w-full overflow-hidden bg-dark-900">
      {/* Background Image - Cinematic Luxury Fragrance Shot */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2400&auto=format&fit=crop" 
          alt="Luxury Perfume Cinematic Campaign" 
          className="w-full h-full object-cover animate-slow-zoom opacity-70"
        />
        {/* Professional Gradient Overlays for Depth and Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
      </div>

      {/* Content - High-End Editorial Layout */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 h-full flex items-center">
        <div className="max-w-4xl pt-16">
          
          {/* Top Label */}
          <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
             <div className="h-[2px] w-16 bg-gold-500"></div>
             <span className="text-gold-400 text-xs md:text-sm font-bold uppercase tracking-[0.3em] pl-1">
               Official Retailer
             </span>
          </div>
          
          {/* Main Headline */}
          <h1 
            className="font-serif text-6xl md:text-8xl lg:text-9xl text-white leading-[0.85] mb-8 opacity-0 animate-fade-in-up tracking-tight" 
            style={{ animationDelay: '0.3s' }}
          >
            Olfactory <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-200 to-gold-600 italic font-light pr-4">Masterpieces.</span>
          </h1>
          
          {/* Subheadline */}
          <p 
            className="text-gray-200 text-lg md:text-xl font-light leading-relaxed max-w-lg mb-12 opacity-0 animate-fade-in-up border-l-2 border-gold-500/50 pl-8" 
            style={{ animationDelay: '0.5s' }}
          >
            Curating the world's most exclusive scents. From the streets of Paris to the souks of Dubai, find your signature essence.
          </p>
          
          {/* CTAs */}
          <div 
            className="flex flex-col sm:flex-row gap-6 opacity-0 animate-fade-in-up" 
            style={{ animationDelay: '0.7s' }}
          >
            <button className="group relative px-12 py-5 bg-white text-dark-900 overflow-hidden transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]">
              <span className="relative z-10 text-xs font-bold uppercase tracking-[0.2em] group-hover:text-white transition-colors duration-300">Shop New Arrivals</span>
              <div className="absolute inset-0 h-full w-full bg-dark-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </button>
            
            <button className="group px-12 py-5 border border-white/40 text-white hover:bg-white hover:text-dark-900 transition-all duration-500 backdrop-blur-sm">
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Explore Niche</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Refined Scroll Indicator */}
      <div className="absolute bottom-12 right-12 flex flex-col items-center gap-4 opacity-70">
        <div className="h-24 w-[1px] bg-gradient-to-b from-transparent via-gold-500 to-transparent"></div>
        <span className="text-[10px] uppercase tracking-widest text-gold-400 rotate-90 origin-center translate-y-4">Scroll</span>
      </div>
    </div>
  );
};

export default Hero;
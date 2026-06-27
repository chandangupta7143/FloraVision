import { FiShare2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import tempAglaonema from '../../assets/images/plants/temp-aglaonema.png';

export default function O2Section() {
  return (
    <section className="w-full bg-[#080d09] py-20 px-6 md:px-12 flex flex-col items-center relative z-10">
      
      {/* Section Title Badge */}
      <div className="mb-20 text-center">
        <div className="inline-block border border-accent-gold/25 text-[15px] font-medium tracking-wide text-white px-6 py-2.5 rounded-[12px] bg-white/[0.01] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.3)] select-none">
          Our Best o2
        </div>
      </div>

      {/* Featured Large Card Container */}
      <div className="max-w-7xl w-full flex flex-col items-center">
        
        {/* Horizontal Glassmorphic Card */}
        <div className="glass-card glass-card-hover rounded-[32px] p-8 md:p-10 w-full lg:w-[75%] flex flex-col md:flex-row items-center gap-8 relative select-none">
          
          {/* Image Container (popping out left) */}
          <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 flex items-center justify-center relative md:-left-16 lg:-left-20 pointer-events-none">
            <img 
              src={tempAglaonema} 
              alt="Aglaonema Air Purifier" 
              className="w-[125%] h-auto object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Card Content (right side of card) */}
          <div className="flex-1 flex flex-col items-start text-left space-y-4 md:-ml-10 lg:-ml-12">
            <span className="text-xs uppercase font-semibold tracking-wider text-accent-green">
              AIR PURIFIER
            </span>
            <h3 className="text-2xl font-bold text-white leading-tight">
              Aglaonema plant
            </h3>
            <p className="text-white/70 text-sm md:text-[15px] leading-relaxed max-w-[480px]">
              Aglaonema plants are known to be one of the best air purifier plants that can help clean indoor air pollutants, making it a great addition to your spaces.
            </p>
            
            <div className="text-lg font-bold text-white pt-2">
              Rs. 350/-
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button className="px-6 py-2.5 border border-white/20 hover:border-accent-green hover:bg-accent-green/10 text-white font-medium text-sm rounded-xl transition-all cursor-pointer">
                Explore
              </button>
              <button 
                aria-label="Share" 
                className="p-3 border border-white/20 hover:border-accent-green hover:bg-accent-green/10 text-white rounded-xl transition-all cursor-pointer"
              >
                <FiShare2 className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Navigation Slider Controls */}
        <div className="flex items-center gap-6 mt-12">
          {/* Left Arrow */}
          <button 
            aria-label="Previous slide"
            className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-accent-green hover:bg-accent-green/10 text-white rounded-xl transition-all cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-green shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
          </div>

          {/* Right Arrow */}
          <button 
            aria-label="Next slide"
            className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-accent-green hover:bg-accent-green/10 text-white rounded-xl transition-all cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>

    </section>
  );
}

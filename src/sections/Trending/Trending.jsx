import { FiShare2 } from 'react-icons/fi';
import { plants } from '../../data/plants';

export default function Trending() {
  const [plant1, plant2] = plants.trending;

  return (
    <section className="w-full bg-[#080d09] py-20 px-6 md:px-12 flex flex-col items-center relative z-10">
      
      {/* Section Title Badge */}
      <div className="mb-20 text-center">
        <div className="inline-block border border-accent-gold/25 text-[15px] font-medium tracking-wide text-white px-6 py-2.5 rounded-[12px] bg-white/[0.01] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.3)] select-none">
          Our Trendy plants
        </div>
      </div>

      {/* Cards Container */}
      <div className="max-w-7xl w-full flex flex-col space-y-16">
        
        {/* Top Card: Plant on Left, Text on Right (Aligned Right) */}
        <div className="w-full flex justify-end">
          <div className="glass-card glass-card-hover rounded-[32px] p-8 md:p-10 w-full lg:w-[75%] flex flex-col md:flex-row items-center gap-8 relative select-none">
            
            {/* Image (popping out left on desktop) */}
            <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 flex items-center justify-center relative md:-left-16 lg:-left-20">
              <img 
                src={plant1.image} 
                alt="Plantain Lilies" 
                className="w-[125%] h-auto object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)] transform -scale-x-100"
              />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-start text-left space-y-4 md:-ml-10 lg:-ml-12">
              <span className="text-xs uppercase font-semibold tracking-wider text-accent-green">
                {plant1.title}
              </span>
              <p className="text-white/70 text-sm md:text-[15px] leading-relaxed max-w-[480px]">
                {plant1.desc}
              </p>
              
              <div className="text-lg font-bold text-white pt-2">
                {plant1.price}
              </div>

              {/* Card Actions */}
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
        </div>

        {/* Bottom Card: Text on Left, Plant on Right (Aligned Left) */}
        <div className="w-full flex justify-start">
          <div className="glass-card glass-card-hover rounded-[32px] p-8 md:p-10 w-full lg:w-[75%] flex flex-col-reverse md:flex-row items-center gap-8 relative select-none">
            
            {/* Content */}
            <div className="flex-1 flex flex-col items-start text-left space-y-4">
              <span className="text-xs uppercase font-semibold tracking-wider text-accent-green">
                {plant2.title}
              </span>
              <p className="text-white/70 text-sm md:text-[15px] leading-relaxed max-w-[480px]">
                {plant2.desc}
              </p>
              
              <div className="text-lg font-bold text-white pt-2">
                {plant2.price}
              </div>

              {/* Card Actions */}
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

            {/* Image (popping out right on desktop) */}
            <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 flex items-center justify-center relative md:-right-16 lg:-right-20">
              <img 
                src={plant2.image} 
                alt="Aloe Succulent" 
                className="w-[125%] h-auto object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

import { FiShoppingBag } from 'react-icons/fi';
import { plants } from '../../data/plants';

export default function TopSelling() {
  return (
    <section className="w-full bg-[#080d09] py-20 px-6 md:px-12 flex flex-col items-center relative z-10">
      
      {/* Section Title Badge */}
      <div className="mb-24 text-center">
        <div className="inline-block border border-accent-gold/25 text-[15px] font-medium tracking-wide text-white px-6 py-2.5 rounded-[12px] bg-white/[0.01] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.3)] select-none">
          Our Top Selling Plants
        </div>
      </div>

      {/* Grid Container */}
      <div className="max-w-7xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24">
        
        {plants.topselling.map((plant) => (
          <div 
            key={plant.id} 
            className="glass-card glass-card-hover rounded-[28px] p-6 pt-0 flex flex-col relative select-none"
          >
            {/* Overlapping Plant Image */}
            <div className="w-full flex justify-center -mt-20 mb-4 h-48 pointer-events-none">
              <img 
                src={plant.image} 
                alt={plant.name} 
                className="h-full w-auto object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* Card Content */}
            <div className="flex-1 flex flex-col items-start text-left space-y-3">
              <h3 className="text-lg font-bold text-white">{plant.name}</h3>
              <p className="text-white/50 text-xs md:text-[13px] leading-relaxed line-clamp-3">
                {plant.desc}
              </p>
            </div>

            {/* Card Bottom: Price and Buy Button */}
            <div className="w-full flex items-center justify-between mt-6 pt-4 border-t border-white/[0.03]">
              <span className="text-[15px] font-bold text-white">{plant.price}</span>
              
              <button 
                aria-label="Add to cart"
                className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-accent-green hover:bg-accent-green hover:text-white text-white/80 rounded-xl transition-all cursor-pointer"
              >
                <FiShoppingBag className="w-[18px] h-[18px]" />
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

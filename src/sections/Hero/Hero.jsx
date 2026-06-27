import { FiPlay, FiStar, FiChevronRight } from 'react-icons/fi';
import heroPlantCard from '../../assets/images/hero/hero-plant-card.png';
import reviewAvatarHero from '../../assets/images/reviews/review-avatar-hero.png';
import backgroundTopiary from '../../assets/images/background/background-topiary.png';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-glow-radial px-6 md:px-12 py-12">
      
      {/* Large Blurred Center Background Plant */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <img 
          src={backgroundTopiary} 
          alt="Decorative Background Plant" 
          className="w-[90%] md:w-[65%] max-w-[800px] h-auto object-contain opacity-35 blur-[3px]"
        />
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Side: Copy, Buttons, Floating Review */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-8">
          
          <div className="space-y-4">
            <h1 className="text-[52px] md:text-[68px] lg:text-[76px] font-bold leading-[1.05] tracking-tight text-white">
              Earth’s Exhale
            </h1>
            <p className="text-white/60 text-base md:text-lg max-w-[540px] leading-relaxed">
              {"“Earth's Exhale” celebrates the beauty and vitality of the Earth's natural environment and its essential role in sustaining life."}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-5">
            <button className="px-8 py-3.5 bg-black border border-white/20 hover:border-accent-green hover:bg-accent-green/10 text-white font-semibold rounded-[10px] transition-all cursor-pointer shadow-lg select-none">
              Buy Now
            </button>
            
            <button className="flex items-center gap-3 text-white/90 hover:text-white font-medium transition-all group cursor-pointer select-none">
              <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-forest shadow-md group-hover:scale-105 transition-transform">
                <FiPlay className="w-4 h-4 fill-forest text-forest ml-0.5" />
              </span>
              <span>Watch Video</span>
            </button>
          </div>

          {/* Floating Customer Review Card */}
          <div className="glass-card rounded-2xl p-4 max-w-[340px] flex items-start gap-4 animate-float select-none">
            <img 
              src={reviewAvatarHero} 
              alt="Alina Laria" 
              className="w-12 h-12 rounded-full border border-white/10 object-cover"
            />
            <div className="flex flex-col items-start space-y-1">
              <span className="text-sm font-semibold text-white">Alina Laria</span>
              <div className="flex items-center gap-0.5 text-accent-gold">
                <FiStar className="w-3.5 h-3.5 fill-accent-gold" />
                <FiStar className="w-3.5 h-3.5 fill-accent-gold" />
                <FiStar className="w-3.5 h-3.5 fill-accent-gold" />
                <FiStar className="w-3.5 h-3.5 fill-accent-gold" />
                <FiStar className="w-3.5 h-3.5 fill-accent-gold" />
              </div>
              <p className="text-white/50 text-[12px] leading-snug text-left">
                I am happy to find such website. Their plant quality and packaging are absolutely incredible.
              </p>
            </div>
          </div>

        </div>

        {/* Right Side: Floating Product Plant Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="glass-card glass-card-hover rounded-3xl p-6 w-full max-w-[340px] flex flex-col items-center relative mt-16 lg:mt-0 select-none">
            
            {/* Plant image overlapping top border */}
            <div className="absolute -top-20 w-48 h-48 flex items-center justify-center pointer-events-none">
              <img 
                src={heroPlantCard} 
                alt="Aglaonema plant" 
                className="w-[110%] h-auto object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.6)] animate-float-delayed"
              />
            </div>

            {/* Content Spacer for overlapping image */}
            <div className="h-28"></div>

            {/* Product details */}
            <div className="w-full flex flex-col items-start space-y-2 text-left">
              <span className="text-xs uppercase font-semibold tracking-wider text-accent-green">
                Indoor Plant
              </span>
              
              <div className="w-full flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Aglaonema plant</h3>
                <FiChevronRight className="w-5 h-5 text-white/50" />
              </div>
            </div>

            {/* CTA in card */}
            <button className="mt-5 w-full py-3 bg-black/40 border border-white/15 hover:bg-accent-green hover:border-accent-green hover:text-white text-white/90 font-medium rounded-xl transition-all cursor-pointer">
              Buy Now
            </button>

            {/* Slider Dots Indicator */}
            <div className="mt-6 flex items-center gap-1.5">
              <span className="w-5 h-1.5 rounded-full bg-accent-green"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

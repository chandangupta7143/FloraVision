import { FiStar } from 'react-icons/fi';
import { reviews } from '../../data/reviews';

export default function Reviews() {
  return (
    <section className="w-full bg-[#080d09] py-20 px-6 md:px-12 flex flex-col items-center relative z-10">
      
      {/* Section Title Badge */}
      <div className="mb-16 text-center">
        <div className="inline-block border border-accent-gold/25 text-[15px] font-medium tracking-wide text-white px-6 py-2.5 rounded-[12px] bg-white/[0.01] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.3)] select-none">
          Customer Review
        </div>
      </div>

      {/* Reviews Cards Grid */}
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {reviews.map((review) => (
          <div 
            key={review.id} 
            className="glass-card glass-card-hover rounded-[24px] p-8 flex flex-col justify-between text-left space-y-6 select-none"
          >
            
            {/* Header: Avatar, Name, Rating */}
            <div className="flex items-center gap-4">
              <img 
                src={review.avatar} 
                alt={review.name} 
                className="w-12 h-12 rounded-full object-cover border border-white/10"
              />
              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-white leading-tight">
                  {review.name}
                </span>
                
                {/* Star Ratings */}
                <div className="flex items-center gap-0.5 mt-1.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <FiStar key={i} className="w-3.5 h-3.5 fill-accent-gold text-accent-gold" />
                  ))}
                </div>
              </div>
            </div>

            {/* Testimonial Text */}
            <p className="text-white/70 text-sm md:text-[14px] leading-relaxed flex-1">
              &ldquo;{review.text}&rdquo;
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}

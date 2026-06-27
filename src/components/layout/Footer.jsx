import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import logoSvg from '../../assets/images/logo/temp-logo.svg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#050805] text-white pt-16 pb-8 px-6 md:px-12 border-t border-white/[0.03] relative z-10">
      
      {/* Footer Top Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 select-none">
        
        {/* Column 1: Brand Info */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center gap-2">
            <img src={logoSvg} alt="FloraVision Logo" className="w-6.5 h-6.5" />
            <span className="font-bold text-[19px] tracking-wide text-white">FloraVision.</span>
          </div>
          <p className="text-white/50 text-xs md:text-[13px] leading-relaxed max-w-[240px]">
            Bringing the fresh peace of nature straight into your modern indoor living spaces.
          </p>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2">
            {['Home', 'Plants Type', 'More', 'Contact'].map((link) => (
              <li key={link}>
                <a 
                  href={`#${link.toLowerCase().replace(' ', '-')}`} 
                  className="text-white/60 hover:text-accent-green text-xs md:text-[13px] transition-all cursor-pointer"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Social Media Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Follow Us</h4>
          <div className="flex items-center gap-3">
            {[
              { icon: <FaFacebookF className="w-4 h-4" />, label: 'Facebook' },
              { icon: <FaInstagram className="w-4 h-4" />, label: 'Instagram' },
              { icon: <FaTwitter className="w-4 h-4" />, label: 'Twitter' }
            ].map((social, index) => (
              <a 
                key={index}
                href={`#${social.label.toLowerCase()}`}
                aria-label={social.label}
                className="w-9 h-9 flex items-center justify-center border border-white/10 hover:border-accent-green hover:bg-accent-green/10 text-white/70 hover:text-white rounded-xl transition-all cursor-pointer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 4: Newsletter */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter</h4>
          <p className="text-white/50 text-xs md:text-[13px] leading-relaxed">
            Subscribe to get latest updates on products and offers.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center w-full relative">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-white/[0.02] border border-white/15 focus:border-accent-green rounded-xl py-2.5 pl-4 pr-12 text-xs md:text-sm text-white placeholder-white/35 outline-none transition-all"
            />
            <button 
              type="submit"
              aria-label="Subscribe"
              className="absolute right-1 w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-accent-green text-white rounded-lg transition-all cursor-pointer"
            >
              <FiArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom Copyright */}
      <div className="max-w-7xl mx-auto pt-6 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4 select-none">
        <p className="text-[11px] md:text-xs text-white/35">
          &copy; {currentYear} FloraVision. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#privacy" className="text-[11px] md:text-xs text-white/35 hover:text-white transition-all">Privacy Policy</a>
          <a href="#terms" className="text-[11px] md:text-xs text-white/35 hover:text-white transition-all">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}

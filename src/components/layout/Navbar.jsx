import { FiSearch, FiShoppingBag, FiMenu, FiChevronDown } from 'react-icons/fi';
import logoSvg from '../../assets/images/logo/temp-logo.svg';

export default function Navbar() {
  return (
    <nav className="w-full bg-transparent border-b border-white/[0.03]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center cursor-pointer select-none">
          <img src={logoSvg} alt="FloraVision" className="h-9 w-auto" />
        </div>

        {/* Center Links */}
        <div className="hidden md:flex items-center space-x-10">
          <a 
            href="#home" 
            className="text-white font-medium text-[15px] hover:text-accent-green transition-colors select-none"
          >
            Home
          </a>
          <a 
            href="#plants-type" 
            className="flex items-center gap-1 text-white/80 font-medium text-[15px] hover:text-accent-green transition-colors select-none"
          >
            Plants Type
            <FiChevronDown className="w-4 h-4 text-white/50" />
          </a>
          <a 
            href="#more" 
            className="text-white/80 font-medium text-[15px] hover:text-accent-green transition-colors select-none"
          >
            More
          </a>
          <a 
            href="#contact" 
            className="text-white/80 font-medium text-[15px] hover:text-accent-green transition-colors select-none"
          >
            Contact
          </a>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-6 md:space-x-8">
          <button 
            aria-label="Search" 
            className="text-white/80 hover:text-white transition-colors cursor-pointer p-1"
          >
            <FiSearch className="w-[22px] h-[22px]" />
          </button>
          
          <button 
            aria-label="Shopping Cart" 
            className="text-white/80 hover:text-white transition-colors cursor-pointer p-1"
          >
            <FiShoppingBag className="w-[22px] h-[22px]" />
          </button>

          <button 
            aria-label="Menu" 
            className="text-white/80 hover:text-white transition-colors cursor-pointer p-1"
          >
            <FiMenu className="w-[22px] h-[22px]" />
          </button>
        </div>

      </div>
    </nav>
  );
}

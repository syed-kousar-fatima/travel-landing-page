
import { useState, useEffect } from 'react';
import { HiMenuAlt3, HiMoon, HiSun, HiGlobe, HiHeart } from 'react-icons/hi';
import { useTheme } from '../../context/ThemeContext';
import Button from '../ui/Button';
import MobileMenu from './MobileMenu';
import useWishlist from '../../hooks/useWishlist'; 
const Navbar = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Tours', href: '#packages' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-lg' 
        : 'py-5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800'
    }`}>
     
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10">
        <div className="flex justify-between items-center">
          <div 
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-brand-primary p-1.5 rounded-lg shadow-md shadow-brand-primary/20 group-hover:scale-110 transition-transform">
              <HiGlobe className="text-white w-6 h-6 md:w-7 md:h-7" />
            </div>
            <span className="font-heading text-xl md:text-2xl font-black tracking-tighter text-slate-900 dark:text-white">
              Travel<span className="text-brand-secondary">Go</span>
            </span>
          </div>
          <div className="hidden md:flex items-center md:space-x-4 lg:space-x-10">
            <div className="flex items-center md:space-x-4 lg:space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => {
                    if (link.name === 'Contact') {
                      e.preventDefault();
                      onNavigate('contact');
                    } else {
                      onNavigate('home');
                    }
                  }}
                  className="font-body text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-brand-primary dark:hover:text-brand-secondary transition-all duration-300 relative group whitespace-nowrap"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3 lg:gap-5 border-l border-slate-200 dark:border-slate-700 md:pl-4 lg:pl-8">
              
              <button 
                onClick={() => onNavigate('wishlist')}
                className="relative p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:scale-110 transition-all duration-300"
                aria-label="View Wishlist"
              >
                <HiHeart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 animate-pulse">
                    {wishlistCount}
                  </span>
                )}
              </button>
              <button 
                onClick={toggleTheme} 
                className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:scale-110 transition-transform duration-300"
                aria-label="Toggle Theme"
              >
                {isDark ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
              </button>
              <Button 
                onClick={() => onNavigate('auth')}
                variant="primary" 
                className="text-xs lg:text-sm px-4 lg:px-7 py-2.5 rounded-xl shadow-md whitespace-nowrap"
              >
                Login / Sign Up
              </Button>
            </div>
          </div>
          <div className="md:hidden flex items-center gap-3">
             <button 
              onClick={() => onNavigate('wishlist')}
              className="relative p-2 text-slate-700 dark:text-slate-200"
            >
              <HiHeart className="w-6 h-6" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[8px] font-bold flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? <HiSun className="w-6 h-6" /> : <HiMoon className="w-6 h-6" />}
            </button>
            <button 
              onClick={() => setIsOpen(true)} 
              className="p-2 rounded-lg text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <HiMenuAlt3 className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu 
        isOpen={isOpen} 
        setIsOpen={setIsOpen} 
        links={navLinks} 
        onNavigate={onNavigate}
      />
    </nav>
  );
};

export default Navbar;

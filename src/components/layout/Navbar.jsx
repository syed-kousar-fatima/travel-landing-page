import React, { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { Link } from 'react-scroll';
import ThemeToggle from '../common/ThemeToggle';
import MobileMenu from './MobileMenu';
import Container from './Container';
import Button from '../common/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'Features', to: 'features' },
    { name: 'Solutions', to: 'solutions' },
    { name: 'About Us', to: 'about' },
    { name: 'Pricing', to: 'pricing' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/80 dark:bg-background-dark/80 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'
    }`}>
      <Container>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-primary-light dark:bg-primary-dark p-1.5 rounded-lg">
              <Leaf className="text-white" size={24} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-bold text-text-light dark:text-text-dark">EcoSaaS</span>
              <span className="text-[8px] font-medium text-primary-light dark:text-primary-dark uppercase tracking-wider">Empowering a Greener Future</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-100}
                duration={500}
                activeClass="text-primary-light dark:text-primary-dark after:scale-x-100"
                className="relative text-sm font-bold text-muted-light dark:text-muted-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors cursor-pointer py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-light dark:after:bg-primary-dark after:scale-x-0 after:transition-transform after:duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <Link to="contact" spy={true} smooth={true} offset={-100} duration={500}>
              <Button variant="primary" className="text-sm py-2.5">
                Get Started
              </Button>
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-4">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-text-light dark:text-text-dark">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </Container>
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} links={navLinks} />
    </nav>
  );
};

export default Navbar;

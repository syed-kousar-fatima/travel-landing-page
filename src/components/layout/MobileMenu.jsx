import React from 'react';
import { X, Leaf } from 'lucide-react';
import Button from '../common/Button';

const MobileMenu = ({ isOpen, setIsOpen, links }) => {
  return (
    <div className={`lg:hidden fixed inset-0 z-[100] transform transition-transform duration-300 ease-in-out ${
      isOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
      <div className="absolute inset-0 bg-white dark:bg-background-dark px-6 py-5">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-2">
            <div className="bg-primary-light dark:bg-primary-dark p-1.5 rounded-lg">
              <Leaf className="text-white" size={24} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-bold text-text-light dark:text-text-dark">
                EcoSaaS
              </span>
              <span className="text-[8px] font-medium text-primary-light dark:text-primary-dark uppercase tracking-wider">
                Empowering a Greener Future
              </span>
            </div>
          </div>
          
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 text-text-light dark:text-text-dark hover:bg-surface-light dark:hover:bg-surface-dark rounded-full transition-colors"
          >
            <X size={32} />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-xl font-semibold text-text-light dark:text-text-dark border-b border-border-light dark:border-border-dark pb-4"
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex flex-col gap-4 mt-8">
            <button className="w-full py-4 font-bold text-text-light dark:text-text-dark border border-border-light dark:border-border-dark rounded-xl">
              Login
            </button>
            <Button className="w-full py-4 rounded-xl">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;

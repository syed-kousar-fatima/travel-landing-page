
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiGlobe } from 'react-icons/hi';
import Button from '../ui/Button';

const MobileMenu = ({ isOpen, setIsOpen, links, onNavigate }) => {
  
  const handleAuthClick = () => {
    onNavigate('auth');
    setIsOpen(false);
  };

  const handleLinkClick = () => {
    onNavigate('home');
    setIsOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[60] md:hidden bg-white dark:bg-slate-900 flex flex-col"
        >
         
          <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="bg-brand-primary p-1.5 rounded-lg shadow-md shadow-brand-primary/20">
                <HiGlobe className="text-white w-6 h-6" />
              </div>
              <span className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                Travel<span className="text-brand-secondary">Go</span>
              </span>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 transition-colors"
              aria-label="Close menu"
            >
              <HiX className="w-6 h-6" />
            </button>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex-1 px-8 py-10 flex flex-col space-y-8 overflow-y-auto"
          >
            {links.map((link) => (
              <motion.a
                variants={itemVariants}
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="font-heading text-4xl font-bold text-slate-900 dark:text-white hover:text-brand-primary dark:hover:text-brand-secondary transition-colors border-b border-slate-50 dark:border-slate-800 pb-4"
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
         
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="px-8 py-10 border-t border-slate-100 dark:border-slate-800 space-y-4"
          >
            <p className="text-center font-para text-sm text-slate-500 dark:text-slate-400 mb-2">
              Ready for your next adventure?
            </p>
            <Button 
              onClick={handleAuthClick}
              variant="primary" 
              className="w-full py-4 text-lg font-bold rounded-2xl shadow-xl shadow-brand-primary/20"
            >
              Login / Sign Up
            </Button>
            <p className="text-center font-para text-xs text-slate-400 dark:text-slate-500 pt-2">
              Explore the world with TravelGo
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;


import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineArrowLeft, HiHeart } from 'react-icons/hi';
import DestinationCard from '../cards/DestinationCard';
import useWishlist from '../../hooks/useWishlist';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const Wishlist = ({ onBack, onExplore }) => {
  const { wishlist, clearWishlist } = useWishlist();

  return (
    <section className="min-h-screen bg-white dark:bg-slate-950 pt-10 pb-24 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand-primary font-bold transition-all group"
          >
            <HiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>

          {wishlist.length > 0 && (
            <button 
              onClick={clearWishlist}
              className="text-red-500 hover:text-red-600 font-body font-bold text-sm underline underline-offset-4"
            >
              Clear All Favorites
            </button>
          )}
        </div>

        <motion.div initial="initial" animate="animate" variants={fadeInUp} className="mb-16 text-center md:text-left">
          <h1 className="font-heading text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-4">
            Your <span className="text-brand-primary">Wishlist</span>
          </h1>
          <p className="font-para text-lg text-slate-500 dark:text-slate-400">
            {wishlist.length} items saved for your next adventure.
          </p>
        </motion.div>

        {wishlist.length > 0 ? (
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence>
              {wishlist.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <DestinationCard destination={item} onExplore={onExplore} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-32 bg-slate-50 dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
            <HiHeart className="w-16 h-16 text-slate-200 dark:text-slate-700 mx-auto mb-6" />
            <h3 className="font-heading text-2xl font-bold text-slate-400 mb-4">Your wishlist is empty</h3>
            <button 
              onClick={onBack}
              className="text-brand-primary font-bold hover:underline"
            >
              Start exploring destinations
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;

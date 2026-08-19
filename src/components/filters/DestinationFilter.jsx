
import { motion } from 'framer-motion';

const categories = ['All', 'City', 'Beach', 'Nature', 'Luxury'];

const DestinationFilter = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="flex items-center justify-center w-full mb-12">
      <div className="flex items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/50 rounded-2xl overflow-x-auto no-scrollbar max-w-full sm:max-w-max">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`relative px-6 py-2.5 rounded-xl font-body text-sm font-bold transition-colors duration-300 whitespace-nowrap ${
                isActive 
                  ? 'text-white' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-brand-primary dark:hover:text-white'
              }`}
            >
       
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-brand-primary rounded-xl shadow-lg shadow-brand-primary/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DestinationFilter;


import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PackageCard from '../cards/PackageCard';
import PackageFilter from '../filters/PackageFilter'; 
import { fadeInUp, staggerContainer } from '../../utils/animations';

const packagesData = [
  { id: 1, name: "Bali Escape", location: "Indonesia", duration: "5 Days", rating: 4.9, price: 750, image: "https://i.pinimg.com/1200x/8f/07/b1/8f07b11a7b470525ab2b9f792b671bad.jpg" },
  { id: 2, name: "Dubai Adventure", location: "UAE", duration: "4 Days", rating: 4.8, price: 950, image: "https://i.pinimg.com/1200x/d7/5c/77/d75c77cbf0770919491f6a7f58a57332.jpg" },
  { id: 3, name: "Swiss Alps Tour", location: "Switzerland", duration: "7 Days", rating: 5.0, price: 1400, image: "https://i.pinimg.com/736x/38/1e/71/381e714ee60f8c08d1a5b41d3a0b776f.jpg" },
  { id: 4, name: "Maldives Getaway", location: "Maldives", duration: "6 Days", rating: 4.9, price: 1200, image: "https://i.pinimg.com/1200x/7f/3f/48/7f3f48752c570d73eab79e59728e050f.jpg" },
  { id: 5, name: "Paris Experience", location: "France", duration: "3 Days", rating: 4.7, price: 850, image: "https://i.pinimg.com/736x/af/8a/c3/af8ac37d5255186ea684b9b12457063d.jpg" },
  { id: 6, name: "Tokyo Discovery", location: "Japan", duration: "5 Days", rating: 4.8, price: 1050, image: "https://i.pinimg.com/736x/70/24/18/7024188ea243ea1f4486c933f2201d48.jpg" },
];

const Packages = ({ onViewPackage }) => {

  const [filters, setFilters] = useState({
    maxPrice: 3000,
    minRating: 0
  });
  const filteredPackages = packagesData.filter(pkg => 
    pkg.price <= filters.maxPrice && 
    pkg.rating >= parseFloat(filters.minRating)
  );

  return (
    <section id="packages" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={fadeInUp} 
            className="font-heading text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Featured Travel Packages
          </motion.h2>
          <motion.p 
            variants={fadeInUp} 
            className="font-para text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Filter through our curated selection of tours to find the perfect match for your budget and preferences.
          </motion.p>
        </motion.div>
        <PackageFilter filters={filters} setFilters={setFilters} />

        <motion.div 
          layout
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPackages.length > 0 ? (
              filteredPackages.map((pkg) => (
                <motion.div
                  layout
                  key={pkg.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <PackageCard 
                    pkg={pkg} 
                    onViewPackage={onViewPackage} 
                  />
                </motion.div>
              ))
            ) : (
           
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="col-span-full py-20 text-center"
              >
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-12 shadow-sm border border-slate-100 dark:border-slate-800">
                  <p className="font-para text-slate-500 dark:text-slate-400 text-xl italic leading-relaxed">
                    No travel packages match your current filters. <br />
                    <button 
                      onClick={() => setFilters({ maxPrice: 3000, minRating: 0 })}
                      className="text-brand-primary font-bold hover:underline mt-4 not-italic"
                    >
                      Clear all filters
                    </button>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;

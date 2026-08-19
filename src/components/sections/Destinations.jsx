
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DestinationCard from '../cards/DestinationCard';
import DestinationFilter from '../filters/DestinationFilter';
import Skeleton from '../ui/Skeleton';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const destinationsData = [
  { id: 1, name: "Thailand", country: "Asia", price: 899, rating: 4.8, image: "https://i.pinimg.com/1200x/18/be/1f/18be1f7af1db345172b4096613fef6a2.jpg", category: "Beach", description: "Experience the perfect blend of vibrant street life and serene beaches." },
  { id: 2, name: "Bali", country: "Indonesia", price: 750, rating: 4.9, image: "https://i.pinimg.com/736x/31/91/f6/3191f6f32074c1c64dab796233f5f192.jpg", category: "Nature", description: "Lush rice terraces, sacred volcanoes, and spiritual retreats await." },
  { id: 3, name: "Maldives", country: "Indian Ocean", price: 1200, rating: 5.0, image: "https://i.pinimg.com/736x/85/50/8a/85508a7fe438e204d3314220d6cc7f20.jpg", category: "Luxury", description: "Indulge in overwater bungalows and crystal clear turquoise lagoons." },
  { id: 4, name: "Dubai", country: "UAE", price: 950, rating: 4.7, image: "https://i.pinimg.com/736x/7c/0b/21/7c0b21d87940281cc097b5378b6a4078.jpg", category: "City", description: "A city of superlatives, from the tallest buildings to desert dunes." },
  { id: 5, name: "Singapore", country: "Asia", price: 800, rating: 4.6, image: "https://i.pinimg.com/1200x/9d/a2/37/9da23795de480f17008eede1e1ed7733.jpg", category: "City", description: "A futuristic garden city blending diverse cultures and world-class food." },
  { id: 6, name: "Paris", country: "France", price: 1100, rating: 4.9, image: "https://i.pinimg.com/736x/32/a6/6a/32a66a13551c88c615ba1228a9282c42.jpg", category: "City", description: "The city of light, love, and iconic landmarks like the Eiffel Tower." },
  { id: 7, name: "Tokyo", country: "Japan", price: 1050, rating: 4.8, image: "https://i.pinimg.com/1200x/11/05/a7/1105a7e37132646db2b9e45630eb0409.jpg", category: "City", description: "Ancient traditions meet high-tech neon lights in Japan's capital." },
];

const Destinations = ({ onExplore }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const filteredData = activeCategory === 'All' 
    ? destinationsData 
    : destinationsData.filter(d => d.category === activeCategory);

  return (
    <section id="destinations" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-2xl mb-10"
          >
            <h2 className="font-heading text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
              Explore Popular <span className="text-brand-primary">Destinations</span>
            </h2>
            <p className="font-para text-slate-500 dark:text-slate-400 text-lg">
              Hand-picked locations across the globe known for their breathtaking beauty, rich culture, and thrilling adventures.
            </p>
          </motion.div>
          <DestinationFilter 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
          />
        </div>

        <motion.div 
          layout
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {loading ? (
              Array(4).fill(0).map((_, i) => (
                <motion.div key={`skeleton-${i}`} variants={fadeInUp}>
                  <Skeleton className="h-[420px] w-full rounded-[2.5rem]" />
                </motion.div>
              ))
            ) : (
           
              filteredData.map(dest => (
                <motion.div
                  layout
                  key={dest.id}
                  variants={fadeInUp}
                  initial="initial"
                  animate="animate"
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <DestinationCard 
                    destination={dest} 
                    onExplore={onExplore} 
                  />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>

        {!loading && filteredData.length === 0 && (
          <div className="text-center py-20">
            <p className="font-para text-slate-500 text-lg italic">No destinations found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Destinations;

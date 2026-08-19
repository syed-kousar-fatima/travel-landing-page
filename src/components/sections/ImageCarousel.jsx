
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import Button from '../ui/Button';
const slides = [
  {
    id: 1,
    image: "https://i.pinimg.com/736x/b7/e5/80/b7e580552dbfb11b414b4678931ac9c7.jpg",
    title: "Crystal Clear Waters",
    subtitle: "Experience the Maldives like never before in our luxury overwater villas."
  },
  {
    id: 2,
    image: "https://i.pinimg.com/736x/ca/00/6d/ca006de8e470eecbe2ad10a2c8d9dd94.jpg",
    title: "Majestic Mountain Peaks",
    subtitle: "Adventure awaits in the heart of the Swiss Alps. Hike, ski, and explore."
  },
  {
    id: 3,
    image: "https://i.pinimg.com/736x/eb/c0/09/ebc00995d21d876cb316b2bc512b128e.jpg",
    title: "Historical Wonders",
    subtitle: "Walk through the path of history in the ancient streets of Rome and Athens."
  },
  {
    id: 4,
    image: "https://i.pinimg.com/736x/4f/eb/e0/4febe0d2fe9a8633c58cfe67e2ce9934.jpg",
    title: "Tropical Paradise",
    subtitle: "Immerse yourself in the lush greenery and spiritual tranquility of Bali."
  },
  {
    id: 5,
    image: "https://i.pinimg.com/736x/cd/95/f3/cd95f3467f7937c6d77b9168cdd0b84d.jpg",
    title: "Futuristic Neon Nights",
    subtitle: "Discover the vibrant energy and high-tech wonders of Tokyo's city streets."
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/1c/a3/11/1ca311a2518a079f619c285c2347d0d8.jpg",
    title: "City of Lights",
    subtitle: "Fall in love with the timeless charm and iconic landmarks of romantic Paris."
  }
];


const ImageCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        <div className="mb-12 text-center md:text-left">
          <h2 className="font-heading text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            Inspiring <span className="text-brand-primary">Destinations</span>
          </h2>
          <p className="font-para text-slate-500 dark:text-slate-400">Get a glimpse of your next dream vacation.</p>
        </div>

        <div className="relative h-[400px] md:h-[600px] w-full overflow-hidden rounded-[3rem] shadow-2xl group">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <img 
                src={slides[current].image} 
                alt={slides[current].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-12 left-8 md:left-16 max-w-xl text-white">
                <motion.h3 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="font-heading text-3xl md:text-5xl font-bold mb-4"
                >
                  {slides[current].title}
                </motion.h3>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="font-para text-lg text-white/80 mb-8 hidden md:block"
                >
                  {slides[current].subtitle}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <Button variant="secondary" className="px-8 py-3">Learn More</Button>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
          <button 
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-brand-primary transition-all opacity-0 group-hover:opacity-100 hidden md:block"
          >
            <HiChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-brand-primary transition-all opacity-0 group-hover:opacity-100 hidden md:block"
          >
            <HiChevronRight className="w-6 h-6" />
          </button>
          <div className="absolute bottom-8 right-12 flex gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  current === i ? 'w-10 bg-brand-primary' : 'w-2 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageCarousel;


import TestimonialCard from '../cards/TestimonialCard';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const testimonials = [
  { 
    id: 1, 
    userName: "Sarah Johnson", 
    destination: "Bali", 
    rating: 5, 
    review: "The best travel experience of my life! Everything from booking to the actual tour was seamless and professional.", 
    userImage: "https://i.pravatar.cc/150?u=sarah" 
  },
  { 
    id: 2, 
    userName: "Michael Chen", 
    destination: "Tokyo", 
    rating: 5, 
    review: "Incredible attention to detail. The local guides provided by TravelGo made our Japan trip truly authentic.", 
    userImage: "https://i.pravatar.cc/150?u=michael" 
  },
  { 
    id: 3, 
    userName: "Emma Wilson", 
    destination: "Paris", 
    rating: 4, 
    review: "A wonderful romantic getaway. The hotel selection was top-notch and the itinerary was perfectly balanced.", 
    userImage: "https://i.pravatar.cc/150?u=emma" 
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            What Our Travelers Say
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="font-para text-slate-500 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Join thousands of happy explorers who have discovered the world with us.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <motion.div key={t.id} variants={fadeInUp}>
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

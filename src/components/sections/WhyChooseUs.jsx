
import { motion } from 'framer-motion';
import { HiShieldCheck, HiOutlineSupport, HiTag, HiGlobe } from 'react-icons/hi';
import FeatureCard from '../cards/FeatureCard';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const features = [
  { 
    icon: HiTag, 
    title: "Best Price Guarantee", 
    description: "We ensure you get the most competitive rates for your dream destinations without compromising on quality." 
  },
  { 
    icon: HiGlobe, 
    title: "Trusted Travel Partners", 
    description: "Collaborating with premium airlines and world-class hotels globally to ensure your comfort and safety." 
  },
  { 
    icon: HiOutlineSupport, 
    title: "24/7 Customer Support", 
    description: "Our dedicated travel experts are available around the clock to assist you at every step of your journey." 
  },
  { 
    icon: HiShieldCheck, 
    title: "Easy & Secure Booking", 
    description: "Experience a seamless booking process protected by industry-leading encryption and security protocols." 
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.span 
            variants={fadeInUp}
            className="text-brand-primary font-body font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
          >
            Our Advantages
          </motion.span>
          <motion.h2 
            variants={fadeInUp}
            className="font-heading text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6"
          >
            Why Choose <span className="text-brand-primary">TravelGo?</span>
          </motion.h2>
          <motion.div 
            variants={fadeInUp}
            className="w-24 h-1.5 bg-brand-secondary mx-auto rounded-full mb-8"
          ></motion.div>
          <motion.p 
            variants={fadeInUp}
            className="font-para text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg"
          >
            We combine technology with personalized service to ensure your journey is as smooth as it is memorable.
          </motion.p>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <FeatureCard 
                icon={feature.icon} 
                title={feature.title} 
                description={feature.description} 
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../common/SectionTittle';
import FeatureCard from '../cards/FeaturedCard';
import { features } from '../../data/features';

const Features = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="features" className="py-24 px-6 bg-surface-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          center
          subtitle="Features"
          title="Powerful Features for Sustainable Growth"
          description="Our platform provides everything you need to track, analyze, and reduce your environmental footprint efficiently."
        />
        
        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;

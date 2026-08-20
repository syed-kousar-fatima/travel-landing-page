import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const NatureImpact = () => {
  const impactPoints = [
    "Reforestation of over 1.5 million trees globally",
    "Removal of 150k tons of plastic from our oceans",
    "Protection of 2.4 million hectares of wildlife habitats",
    "Supporting 100+ local communities in sustainable farming"
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-primary-light/5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">Our Real-World <span className="text-primary-light">Nature Impact</span></h2>
          <p className="text-lg text-muted-light dark:text-muted-dark mb-8">
            We don't just provide software; we drive actual environmental change. Every subscription contributes directly to reforestation projects and ocean cleanup initiatives.
          </p>

          <ul className="space-y-4 mb-10">
            {impactPoints.map((point, index) => (
              <li key={index} className="flex items-center gap-3 text-text-light dark:text-text-dark font-medium">
                <CheckCircle2 className="text-primary-light flex-shrink-0" size={20} />
                {point}
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white dark:bg-surface-dark rounded-2xl shadow-sm text-center">
              <p className="text-3xl font-bold text-primary-light mb-2">150k</p>
              <p className="text-sm font-semibold">Tons of plastic removed</p>
            </div>
            <div className="p-6 bg-white dark:bg-surface-dark rounded-2xl shadow-sm text-center">
              <p className="text-3xl font-bold text-accent-light mb-2">2.4M</p>
              <p className="text-sm font-semibold">Hectares protected</p>
            </div>
          </div>
        </motion.div>
        
        <div className="relative w-full max-w-2xl mx-auto lg:max-w-none">
          <img 
            src="/src/assets/images/nature-impact.jpg" 
            className="w-full h-[300px] md:h-[450px] lg:h-[550px] object-cover rounded-3xl shadow-xl" 
            alt="Impact" 
          />
          <div className="absolute inset-0 bg-primary-light/20 rounded-3xl" />
        </div>
      </div>
    </section>
  );
};

export default NatureImpact;

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from '../common/Button';

const PricingCard = ({ plan, price, features, isPopular }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: isPopular ? 1.05 : 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className={`relative p-8 rounded-[2.5rem] border transition-all duration-300 ${
        isPopular 
          ? 'bg-white dark:bg-surface-dark border-primary-light dark:border-primary-dark shadow-[0_20px_50px_rgba(22,163,74,0.15)] z-10' 
          : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark'
      }`}
    >
      {isPopular && (
        <motion.span 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-light dark:bg-primary-dark text-white px-6 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest shadow-lg"
        >
          Recommended
        </motion.span>
      )}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-muted-light dark:text-muted-dark mb-2">{plan}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-extrabold text-text-light dark:text-text-dark">USD {price}</span>
          <span className="text-muted-light dark:text-muted-dark font-medium">/mo</span>
        </div>
      </div>
      <ul className="space-y-4 mb-10">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3 text-sm text-text-light dark:text-text-dark">
            <div className="bg-primary-light/10 dark:bg-primary-dark/10 p-1 rounded-full">
              <Check size={14} className="text-primary-light dark:text-primary-dark" />
            </div>
            {feature}
          </li>
        ))}
      </ul>
      <Button 
        variant={isPopular ? 'primary' : 'outline'} 
        className="w-full py-4 rounded-2xl text-lg"
      >
        Choose Plan
      </Button>
    </motion.div>
  );
};

export default PricingCard;

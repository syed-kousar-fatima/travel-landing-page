import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-surface-light dark:bg-surface-dark p-8 rounded-3xl border border-border-light dark:border-border-dark hover:shadow-2xl hover:shadow-primary-light/10 transition-shadow duration-300 group"
    >
      <motion.div 
        whileHover={{ rotate: 10, scale: 1.1 }}
        className="w-14 h-14 bg-primary-light/10 dark:bg-primary-dark/10 rounded-2xl flex items-center justify-center mb-6"
      >
        <Icon className="text-primary-light dark:text-primary-dark" size={28} />
      </motion.div>
      <h3 className="text-xl font-bold mb-3 text-text-light dark:text-text-dark">{title}</h3>
      <p className="text-muted-light dark:text-muted-dark leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, index }) => {
  const getInitialAnimation = (i) => {
    const directions = [
      { x: -100, y: -100 },
      { x: 100, y: -100 },
      { x: -100, y: 100 },
      { x: 100, y: 100 },
    ];
    return directions[i % 4];
  };

  return (
    <motion.div 
      initial={{ 
        opacity: 0, 
        ...getInitialAnimation(index) 
      }}
      whileInView={{ 
        opacity: 1, 
        x: 0, 
        y: 0 
      }}
      viewport={{ once: true }}
      transition={{ 
        duration: 1.5, 
        ease: "easeOut",
        delay: index * 0.1 
      }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3 } 
      }}
      className="bg-surface-light dark:bg-surface-dark p-8 rounded-[2.5rem] border border-border-light dark:border-border-dark flex flex-col items-center text-center h-full group hover:shadow-2xl hover:shadow-primary-light/10 transition-all duration-500"
    >
      <div className="mb-6 p-5 bg-primary-light/5 dark:bg-primary-dark/5 rounded-2xl w-fit group-hover:bg-primary-light/10 transition-colors duration-500">
        <Icon className="text-primary-light dark:text-primary-dark" size={32} />
      </div>
      
      <h3 className="text-2xl font-bold mb-4 text-text-light dark:text-text-dark group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors duration-500">
        {title}
      </h3>
      
      <p className="text-muted-light dark:text-muted-dark mb-8 flex-grow leading-relaxed text-lg">
        {description}
      </p>
      
      <motion.button 
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-3 text-primary-light dark:text-primary-dark font-extrabold text-lg w-fit"
      >
        Explore Solution 
        <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform duration-300" />
      </motion.button>
    </motion.div>
  );
};

export default ServiceCard;

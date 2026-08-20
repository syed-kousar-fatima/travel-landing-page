import React from 'react';
import { motion } from 'framer-motion';

const BlogCard = ({ image, date, title, category }) => {
  return (
    <motion.div 
      whileHover="hover"
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-[2rem] mb-6 aspect-[16/10] shadow-lg">
        <motion.img 
          variants={{ hover: { scale: 1.1 } }}
          transition={{ duration: 0.6 }}
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-5 left-5">
          <span className="bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md px-4 py-1.5 rounded-xl text-xs font-bold text-primary-light dark:text-primary-dark shadow-sm">
            {category}
          </span>
        </div>
      </div>
      <p className="text-sm font-semibold text-primary-light dark:text-primary-dark mb-2">{date}</p>
      <h3 className="text-2xl font-bold text-text-light dark:text-text-dark group-hover:text-primary-light transition-colors leading-tight">
        {title}
      </h3>
    </motion.div>
  );
};

export default BlogCard;

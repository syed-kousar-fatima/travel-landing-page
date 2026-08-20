import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ quote, author, role, avatar, rating = 5 }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-surface-dark p-10 rounded-[2.5rem] border border-border-light dark:border-border-dark relative shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Quote className="absolute top-10 right-10 text-primary-light/5 dark:text-primary-dark/5" size={80} />
      <div className="flex gap-1 mb-8">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-xl text-text-light dark:text-text-dark italic mb-10 leading-relaxed font-medium">
        "{quote}"
      </p>
      <div className="flex items-center gap-5">
        <div className="relative">
          <img src={avatar} alt={author} className="w-14 h-14 rounded-2xl object-cover shadow-md" />
          <div className="absolute -bottom-2 -right-2 bg-primary-light w-5 h-5 rounded-full border-2 border-white dark:border-surface-dark" />
        </div>
        <div>
          <h4 className="font-extrabold text-text-light dark:text-text-dark text-lg">{author}</h4>
          <p className="text-sm font-semibold text-muted-light dark:text-muted-dark">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;

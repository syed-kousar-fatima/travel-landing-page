import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiOutlinePlay, HiOutlineArrowRight } from 'react-icons/hi';
import Button from '../common/Button';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-light/5 to-transparent dark:from-primary-dark/5" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary-light/10 dark:bg-primary-dark/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-accent-light/10 dark:bg-accent-dark/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary-light/10 dark:bg-primary-dark/10 text-primary-light dark:text-primary-dark text-sm font-bold mb-6"
          >
            Sustainable Tech for a Greener Future
          </motion.span>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-text-light dark:text-text-dark leading-[1.1] mb-6">
            Sustainable Solutions for a <span className="text-primary-light dark:text-primary-dark">Better Tomorrow</span>
          </h1>
          <p className="text-lg text-muted-light dark:text-muted-dark mb-10 max-w-lg leading-relaxed">
            EcoSaaS helps businesses and communities manage their environmental impact with smart, data-driven solutions that scale with your growth.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="contact" spy={true} smooth={true} offset={-80} duration={500}>
              <Button className="flex items-center gap-2 px-8 py-4">
                Get Started Free <HiOutlineArrowRight size={20} />
              </Button>
            </Link>
            <button className="flex items-center gap-3 px-8 py-4 rounded-full font-bold text-text-light dark:text-text-dark border border-border-light dark:border-border-dark hover:bg-surface-light dark:hover:bg-surface-dark transition-all">
              <div className="w-10 h-10 rounded-full bg-primary-light/10 dark:bg-primary-dark/10 flex items-center justify-center text-primary-light dark:text-primary-dark">
                <HiOutlinePlay size={20} />
              </div>
              Watch Demo
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img 
            src="/src/assets/images/nature.jpg" 
            alt="Nature Dashboard" 
            className="w-full h-auto rounded-3xl shadow-2xl border border-border-light dark:border-border-dark"
          />
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-xl border border-border-light dark:border-border-dark hidden md:block">
            <p className="text-sm font-bold text-muted-light dark:text-muted-dark mb-1">CO2 Reduction</p>
            <p className="text-2xl font-bold text-primary-light dark:text-primary-dark">+24.5%</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

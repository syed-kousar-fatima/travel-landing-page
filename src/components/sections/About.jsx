import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle } from 'react-icons/hi';
import SectionTitle from '../common/SectionTittle';
import { impactData } from '../../data/impactData';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img 
            src="/src/assets/images/sustainibility.jpg" 
            alt="Sustainability" 
            className="rounded-3xl shadow-2xl"
          />
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-light/20 rounded-full blur-3xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <SectionTitle 
            subtitle="About Us"
            title="Building a Greener Future Together"
            description="EcoSaaS is on a mission to empower organizations with the tools they need to reduce their environmental impact and create a sustainable planet."
          />
          
          <div className="space-y-6 mt-8">
            {impactData.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="mt-1 bg-primary-light/10 dark:bg-primary-dark/10 p-2 rounded-lg text-primary-light dark:text-primary-dark">
                  <item.icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-light dark:text-text-dark text-lg">{item.title}</h4>
                  <p className="text-muted-light dark:text-muted-dark">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

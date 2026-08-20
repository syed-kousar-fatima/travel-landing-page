import React from 'react';
import { motion } from 'framer-motion';
import Button from '../common/Button';

const CTA = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto bg-[#064E3B] rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8">Ready to Make a Difference?</h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of organizations already building a sustainable future. Get started for free today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-white text-[#064E3B] hover:bg-white/90 px-10 py-5 text-lg">
              Get Started Free
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-10 py-5 text-lg">
              Schedule a Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

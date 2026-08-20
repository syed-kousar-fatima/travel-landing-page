import React from 'react';
import { partnerData } from '../../data/partnerData';

const Partners = () => {
  return (
    <section className="py-16 px-6 border-y border-border-light dark:border-border-dark">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm font-bold text-muted-light dark:text-muted-dark uppercase tracking-widest mb-10">
          Trusted by Industry Leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {partnerData.map((partner, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-border-light dark:border-border-dark hover:scale-110 transition-transform cursor-pointer w-24 h-24 md:w-28 md:h-28 overflow-hidden"
            >
              <img 
                src={partner.img} 
                alt={partner.name} 
                className="w-full h-full object-contain rounded-lg" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;

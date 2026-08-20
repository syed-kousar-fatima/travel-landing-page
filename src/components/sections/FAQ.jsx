import React, { useState } from 'react';
import SectionTitle from '../common/SectionTittle';
import { faqData } from '../../data/faqData';
import { HiOutlinePlus, HiOutlineMinus } from 'react-icons/hi';

const FAQ = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionTitle center subtitle="FAQ" title="Frequently Asked Questions" />
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border border-border-light dark:border-border-dark rounded-2xl overflow-hidden">
              <button 
                onClick={() => setActive(active === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left font-bold text-lg hover:bg-surface-light dark:hover:bg-surface-dark transition-colors"
              >
                {item.question}
                {active === index ? <HiOutlineMinus /> : <HiOutlinePlus />}
              </button>
              {active === index && (
                <div className="p-6 pt-0 text-muted-light dark:text-muted-dark leading-relaxed animate-in slide-in-from-top-2">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

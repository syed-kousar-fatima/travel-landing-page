import React from 'react';
import SectionTitle from '../common/SectionTittle';
import PricingCard from '../cards/PricingCard';
import { pricingData } from '../../data/pricingData';

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          center
          subtitle="Pricing Plans"
          title="Scale Your Impact"
          description="Choose a plan that fits your organization's sustainability goals and start tracking today."
        />
        <div className="grid md:grid-cols-3 gap-8 mt-12 items-center">
          {pricingData.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

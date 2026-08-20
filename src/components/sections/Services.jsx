import React from 'react';
import SectionTitle from '../common/SectionTittle';
import ServiceCard from '../cards/ServiceCard';
import { services } from '../../data/services';

const Services = () => {
  return (
    <section id="solutions" className="py-24 px-6 bg-background-light dark:bg-surface-dark">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          center
          subtitle="Solutions"
          title="Solutions for Every Industry"
          description="Whether you are a startup or an enterprise, our solutions are tailored to your specific environmental needs."
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {services.map((service, index) => (
            <ServiceCard key={service.id} index={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

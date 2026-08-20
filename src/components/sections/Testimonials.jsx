import React from 'react';
import SectionTitle from '../common/SectionTittle';
import TestimonialCard from '../cards/TestimonialCard';
import { testimonials } from '../../data/testimonials';

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-primary-light/5">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          center
          subtitle="Testimonials"
          title="What Our Clients Say"
          description="Join hundreds of organizations that have already transformed their environmental impact with EcoSaaS."
        />
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

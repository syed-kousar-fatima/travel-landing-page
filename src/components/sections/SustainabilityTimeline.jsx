import React from 'react';
import TimelineCard from '../cards/TimelineCard';
import SectionTitle from '../common/SectionTittle';
import { timelineData } from '../../data/timelineData';

const SustainabilityTimeline = () => {
  return (
    <section className="py-24 px-6 bg-surface-light dark:bg-background-dark">
      <div className="max-w-4xl mx-auto">
        <SectionTitle 
          center
          subtitle="Our Journey"
          title="Sustainability Timeline"
          description="A look back at how we've grown and the milestones we've achieved in our mission to save the planet."
        />
        <div className="mt-16">
          {timelineData.map((item, index) => (
            <TimelineCard 
              key={index} 
              {...item} 
              isLast={index === timelineData.length - 1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SustainabilityTimeline;

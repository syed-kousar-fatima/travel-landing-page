import React from 'react';

const TimelineCard = ({ year, title, description, isLast }) => {
  return (
    <div className="flex gap-8 group">
      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-primary-light dark:bg-primary-dark ring-4 ring-primary-light/20" />
        {!isLast && <div className="w-0.5 flex-grow bg-border-light dark:bg-border-dark my-2" />}
      </div>
      <div className="pb-12">
        <span className="text-primary-light dark:text-primary-dark font-bold text-lg">{year}</span>
        <h3 className="text-xl font-bold mt-1 mb-3 text-text-light dark:text-text-dark">{title}</h3>
        <p className="text-muted-light dark:text-muted-dark max-w-md">{description}</p>
      </div>
    </div>
  );
};

export default TimelineCard;

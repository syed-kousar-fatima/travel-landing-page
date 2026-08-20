import React from 'react';

const SectionTitle = ({ subtitle, title, description, center = false }) => {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {subtitle && (
        <span className="text-primary-light dark:text-primary-dark font-bold uppercase tracking-wider text-sm">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-text-light dark:text-text-dark">
        {title}
      </h2>
      {description && (
        <p className={`text-muted-light dark:text-muted-dark max-w-2xl ${center ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;

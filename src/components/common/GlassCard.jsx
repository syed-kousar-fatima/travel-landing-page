import React from 'react';

const GlassCard = ({ children, className = '' }) => {
  return (
    <div className={`backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/5 rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
};

export default GlassCard;

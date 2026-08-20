import React from 'react';

const Badge = ({ children, variant = 'primary' }) => {
  const styles = {
    primary: 'bg-primary-light/10 text-primary-light dark:text-primary-dark',
    accent: 'bg-accent-light/10 text-accent-light dark:text-accent-dark',
    muted: 'bg-muted-light/10 text-muted-light dark:text-muted-dark'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${styles[variant]}`}>
      {children}
    </span>
  );
};

export default Badge;

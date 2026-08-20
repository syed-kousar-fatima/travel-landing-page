import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const variants = {
    primary: 'bg-primary-light dark:bg-primary-dark text-white hover:opacity-90',
    secondary: 'bg-secondary-light dark:bg-secondary-dark text-white hover:opacity-90',
    outline: 'border-2 border-primary-light dark:border-primary-dark text-primary-light dark:text-primary-dark hover:bg-primary-light/10',
    ghost: 'text-muted-light dark:text-muted-dark hover:text-primary-light dark:hover:text-primary-dark'
  };

  return (
    <button 
      className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

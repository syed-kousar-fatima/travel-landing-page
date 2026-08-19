
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const variants = {
    primary: 'bg-brand-primary text-white hover:bg-teal-700',
    secondary: 'bg-brand-secondary text-white hover:bg-amber-600',
    outline: 'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white',
    ghost: 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`px-6 py-2.5 rounded-full font-body font-semibold transition-all duration-300 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;

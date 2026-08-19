
const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-brand-primary/10 text-brand-primary',
    secondary: 'bg-brand-secondary/10 text-brand-secondary',
    glass: 'bg-white/20 backdrop-blur-md text-white border border-white/30'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold font-body uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;

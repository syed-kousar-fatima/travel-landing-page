
const Card = ({ children, className = '', hover = true }) => {
  return (
    <div className={`
      bg-white dark:bg-slate-800 
      border border-slate-100 dark:border-slate-700 
      rounded-3xl overflow-hidden 
      shadow-sm 
      ${hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : ''} 
      ${className}
    `}>
      {children}
    </div>
  );
};

export default Card;

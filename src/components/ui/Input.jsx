
const Input = ({ icon: Icon, className = '', ...props }) => {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      {Icon && (
        <div className="absolute left-4 text-brand-primary">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <input
        className={`w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 font-para text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all ${Icon ? 'pl-12' : 'px-4'}`}
        {...props}
      />
    </div>
  );
};

export default Input;

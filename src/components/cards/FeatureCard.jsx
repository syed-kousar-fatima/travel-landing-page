
import Card from '../ui/Card';

const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <Card className="p-10 group text-center h-full flex flex-col items-center hover:bg-brand-primary transition-all duration-500 border-none shadow-xl shadow-slate-200/50 dark:shadow-none">
    
      <div className="w-20 h-20 bg-brand-primary/10 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-white/20 group-hover:rotate-[15deg] group-hover:scale-110 transition-all duration-500 ease-out">
        <Icon className="w-10 h-10 text-brand-primary group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-white transition-colors duration-300">
        {title}
      </h3>
      <p className="font-para text-base text-slate-500 dark:text-slate-400 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
        {description}
      </p>
      
      <div className="mt-auto pt-8">
        <div className="w-12 h-1.5 bg-brand-secondary/30 dark:bg-slate-700 rounded-full group-hover:bg-white/40 transition-all duration-300 group-hover:w-20"></div>
      </div>
    </Card>
  );
};

export default FeatureCard;

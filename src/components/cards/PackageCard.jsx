
import { HiClock, HiStar, HiArrowRight } from 'react-icons/hi';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
const PackageCard = ({ pkg, onViewPackage }) => {
  const inrPrice = (pkg.price * 84).toLocaleString('en-IN');

  return (
    <Card className="flex flex-col h-full group relative overflow-hidden">

      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
     
        <div className="absolute top-4 left-4">
          <Badge variant="glass" className="flex items-center gap-1.5 py-2 px-3">
            <HiClock className="w-4 h-4" /> 
            <span className="font-body font-bold">{pkg.duration}</span>
          </Badge>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow bg-white dark:bg-slate-900 transition-colors">
        <div className="flex justify-between items-center mb-3">
        
          <span className="text-brand-primary font-body text-xs font-bold uppercase tracking-widest">
            {pkg.location}
          </span>
    
          <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-lg">
            <HiStar className="text-brand-secondary w-4 h-4" />
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {pkg.rating}
            </span>
          </div>
        </div>
 
        <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-4 flex-grow leading-tight group-hover:text-brand-primary transition-colors">
          {pkg.name}
        </h3>
        <div className="flex justify-between items-end pt-5 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-col">
            <p className="text-[10px] text-slate-400 font-para uppercase tracking-widest mb-1">
              Starting from
            </p>
           
            <span className="text-2xl font-bold text-slate-900 dark:text-white font-body">
              ${pkg.price}
            </span>
            <span className="text-xs font-medium text-brand-primary/80 dark:text-brand-secondary/80">
              ₹{inrPrice}
            </span>
          </div>
          <button 
            onClick={() => onViewPackage(pkg)}
            className="flex items-center gap-2 text-brand-primary font-bold font-body text-sm hover:gap-3 transition-all group-hover:text-brand-secondary pb-1 cursor-pointer z-20"
            aria-label={`View details for ${pkg.name}`}
          >
            View Details <HiArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Card>
  );
};

export default PackageCard;

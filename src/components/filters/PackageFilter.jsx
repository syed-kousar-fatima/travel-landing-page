
import { HiStar, HiAdjustments, HiChevronDown } from 'react-icons/hi';

const PackageFilter = ({ filters, setFilters }) => {
  const handlePriceChange = (e) => {
    setFilters(prev => ({ ...prev, maxPrice: e.target.value }));
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-[2rem] shadow-xl mb-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        
        <div className="flex items-center gap-3 text-slate-900 dark:text-white border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800 pb-4 md:pb-0 md:pr-8">
          <HiAdjustments className="w-6 h-6 text-brand-primary" />
          <span className="font-heading font-bold text-lg">Filter Tours</span>
        </div>
        <div className="flex-1 w-full space-y-3">
          <div className="flex justify-between items-center">
            <label className="font-body text-xs font-bold uppercase text-slate-400 tracking-wider">Max Price</label>
            <span className="font-body font-black text-brand-primary">${filters.maxPrice}</span>
          </div>
          <input 
            type="range" 
            min="500" 
            max="3000" 
            step="100"
            value={filters.maxPrice}
            onChange={handlePriceChange}
            className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
        </div>
        <div className="w-full md:w-48 space-y-2">
          <label className="font-body text-xs font-bold uppercase text-slate-400 tracking-wider ml-1">Min Rating</label>
          <div className="relative">
            <select 
              value={filters.minRating}
              onChange={(e) => setFilters(prev => ({ ...prev, minRating: e.target.value }))}
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-3 px-4 font-body text-sm font-bold text-slate-900 dark:text-white appearance-none cursor-pointer focus:ring-2 focus:ring-brand-primary transition-all"
            >
              <option value="0">All Ratings</option>
              <option value="4">4.0+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="4.8">4.8+ Stars</option>
            </select>
            <HiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
        <button 
          onClick={() => setFilters({ maxPrice: 3000, minRating: 0 })}
          className="text-slate-400 hover:text-red-500 font-body text-sm font-bold transition-colors whitespace-nowrap"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default PackageFilter;


import { HiSearch, HiCalendar, HiUsers } from 'react-icons/hi';
import Button from '../ui/Button';

const SearchBox = () => {
  return (
    <div className="bg-white/10 backdrop-blur-2xl p-3 rounded-[2rem] border border-white/20 shadow-2xl max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl flex items-center gap-3 transition-all focus-within:ring-2 focus-within:ring-brand-primary">
          <HiSearch className="text-brand-primary w-6 h-6" />
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Location</span>
            <input type="text" placeholder="Where to?" className="bg-transparent border-none p-0 focus:ring-0 font-body text-sm font-bold dark:text-white" />
          </div>
        </div>
        
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl flex items-center gap-3 transition-all focus-within:ring-2 focus-within:ring-brand-primary">
          <HiCalendar className="text-brand-primary w-6 h-6" />
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Date</span>
            <input type="text" placeholder="Add date" className="bg-transparent border-none p-0 focus:ring-0 font-body text-sm font-bold dark:text-white" />
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl flex items-center gap-3 transition-all focus-within:ring-2 focus-within:ring-brand-primary">
          <HiUsers className="text-brand-primary w-6 h-6" />
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Travelers</span>
            <input type="text" placeholder="Add guests" className="bg-transparent border-none p-0 focus:ring-0 font-body text-sm font-bold dark:text-white" />
          </div>
        </div>

        <Button className="h-full rounded-2xl py-4 md:py-0 text-lg shadow-xl shadow-brand-primary/30">
          Search
        </Button>
      </div>
    </div>
  );
};

export default SearchBox;

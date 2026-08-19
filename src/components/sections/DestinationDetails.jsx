
import { HiOutlineArrowLeft, HiStar, HiLocationMarker, HiCalendar, HiShieldCheck } from 'react-icons/hi';
import Button from '../ui/Button';

const DestinationDetails = ({ destination, onBack }) => {
  if (!destination) return null;

  const inrPrice = (destination.price * 84).toLocaleString('en-IN');

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand-primary font-bold mb-8 transition-colors group"
        >
          <HiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Destinations
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <img 
              src={destination.image} 
              alt={destination.name} 
              className="w-full h-[500px] object-cover rounded-[2.5rem] shadow-2xl"
            />
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden">
                   <img src={destination.image} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity cursor-pointer" alt="gallery" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 text-brand-primary font-bold uppercase tracking-widest text-sm mb-2">
                <HiLocationMarker /> {destination.country}
              </div>
              <h1 className="font-heading text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-4">
                {destination.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-amber-500">
                  <HiStar className="w-5 h-5" />
                  <span className="font-bold">{destination.rating}</span>
                </div>
                <span className="text-slate-400">|</span>
                <span className="text-slate-500 dark:text-slate-400 font-para">2.5k+ Reviews</span>
              </div>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-para">
              {destination.description || "Experience the magic of this world-class destination. From breathtaking views to rich cultural heritage, every corner offers a new story to tell."}
            </p>

            <div className="grid grid-cols-2 gap-6 py-8 border-y border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-primary">
                  <HiCalendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Best Time</p>
                  <p className="font-body font-bold text-slate-900 dark:text-white">Oct - Mar</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-primary">
                  <HiShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Safety</p>
                  <p className="font-body font-bold text-slate-900 dark:text-white">High Priority</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[2rem] flex flex-col sm:flex-row justify-between items-center gap-6">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Price</p>
                <div className="flex flex-col">
                  <span className="text-4xl font-black text-slate-900 dark:text-white">${destination.price}</span>
                  <span className="text-brand-primary font-bold">₹{inrPrice} / person</span>
                </div>
              </div>
              <Button variant="primary" className="w-full sm:w-auto px-12 py-5 text-lg font-bold shadow-xl shadow-brand-primary/20">
                Book This Trip
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;

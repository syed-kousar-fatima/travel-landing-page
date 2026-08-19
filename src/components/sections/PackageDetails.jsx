
import { motion } from 'framer-motion';
import { HiStar, HiLocationMarker, HiClock, HiCheckCircle, HiXCircle, HiOutlineArrowLeft, HiCalendar, HiUsers } from 'react-icons/hi';
import Button from '../ui/Button';

const PackageDetails = ({ packageData, onBack }) => {
  if (!packageData) return null;
  const inrPrice = (packageData.price * 84).toLocaleString('en-IN');

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500">
      
      <section className="relative h-[60vh] flex items-end pb-12 overflow-hidden">
        <img src={packageData.image} className="absolute inset-0 w-full h-full object-cover" alt="banner" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white mb-6 font-bold transition-colors">
            <HiOutlineArrowLeft /> Back to Explore
          </button>
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-brand-secondary font-bold uppercase tracking-widest text-sm">
                <HiLocationMarker /> {packageData.location}
              </div>
              <h1 className="font-heading text-4xl md:text-6xl font-black text-white">{packageData.name}</h1>
              <div className="flex items-center gap-4 text-white/90">
                <div className="flex items-center gap-1 text-amber-400"><HiStar /> {packageData.rating} Rating</div>
                <span>•</span>
                <div className="flex items-center gap-1"><HiClock /> {packageData.duration}</div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-white hidden md:block">
              <p className="text-sm opacity-80">Starting Price</p>
              <p className="text-3xl font-black">${packageData.price} <span className="text-sm font-normal">/ person</span></p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px]">
          <div className="md:col-span-2 rounded-3xl overflow-hidden shadow-lg">
            <img src={packageData.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="gallery" />
          </div>
          <div className="grid grid-rows-2 gap-4 md:col-span-1">
            <div className="rounded-3xl overflow-hidden shadow-lg"><img src="https://i.pinimg.com/1200x/43/50/c5/4350c55a4f9e892066335726d3fa9572.jpg" className="w-full h-full object-cover" alt="gallery" /></div>
            <div className="rounded-3xl overflow-hidden shadow-lg"><img src="https://i.pinimg.com/736x/0e/53/43/0e534390d26e0be5faa6d9b76257c48d.jpg" className="w-full h-full object-cover" alt="gallery" /></div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg hidden md:block">
            <img src="https://i.pinimg.com/736x/6f/c1/e5/6fc1e55479d2cfaacb0bf14348176136.jpg" className="w-full h-full object-cover" alt="gallery" />
          </div>
        </div>
      </section>
      <section className="py-12 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-[70%] space-y-12">
            <div>
              <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-6">Overview</h2>
              <p className="font-para text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                Experience the ultimate luxury getaway with our {packageData.name}. This curated tour takes you through the most iconic spots in {packageData.location}, offering a perfect blend of adventure and relaxation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl">
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <HiCheckCircle className="text-green-500" /> Included
                </h3>
                <ul className="space-y-3 font-para text-slate-600 dark:text-slate-400">
                  <li>• 5-Star Hotel Accommodation</li>
                  <li>• Daily Breakfast and Dinner</li>
                  <li>• Professional English Speaking Guide</li>
                  <li>• All Entrance Fees and Taxes</li>
                </ul>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl">
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <HiXCircle className="text-red-500" /> Excluded
                </h3>
                <ul className="space-y-3 font-para text-slate-600 dark:text-slate-400">
                  <li>• International Airfare</li>
                  <li>• Personal Expenses & Tips</li>
                  <li>• Travel Insurance</li>
                  <li>• Lunch during free time</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-8">Tour Plan</h2>
              <div className="space-y-6">
                {[1, 2, 3].map((day) => (
                  <div key={day} className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold">0{day}</div>
                      <div className="flex-1 w-0.5 bg-slate-200 dark:bg-slate-800 my-2"></div>
                    </div>
                    <div className="pb-8">
                      <h4 className="font-heading text-xl font-bold text-slate-900 dark:text-white">Day {day}: Arrival & Exploration</h4>
                      <p className="font-para text-slate-500 dark:text-slate-400 mt-2">Welcome to {packageData.location}. After check-in, we start our first tour to the city center and enjoy a traditional welcome dinner.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:w-[30%]">
            <div className="sticky top-24 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-[2.5rem] shadow-2xl space-y-6">
              <div>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-wider">Total Package Price</p>
                <div className="flex flex-col mt-1">
                  <span className="text-4xl font-black text-slate-900 dark:text-white">${packageData.price}</span>
                  <span className="text-brand-primary font-bold">₹{inrPrice} / person</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-2">Travel Date</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <HiCalendar className="text-brand-primary" />
                    <input type="date" className="bg-transparent border-none p-0 focus:ring-0 text-sm font-bold dark:text-white w-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-2">Travelers</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <HiUsers className="text-brand-primary" />
                    <input type="number" min="1" defaultValue="1" className="bg-transparent border-none p-0 focus:ring-0 text-sm font-bold dark:text-white w-full" />
                  </div>
                </div>
              </div>

              <Button variant="primary" className="w-full py-5 text-lg font-bold rounded-2xl shadow-xl shadow-brand-primary/20">
                Book Now
              </Button>
              
              <p className="text-center text-xs text-slate-400 font-para">Free cancellation up to 48 hours before the trip.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is the best time to visit?", a: "The best time is between October and March when the weather is pleasant." },
              { q: "Are flights included in the package?", a: "No, international airfare is not included to give you flexibility with your airline choice." }
            ].map((faq, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <h4 className="font-heading font-bold text-slate-900 dark:text-white mb-2">{faq.q}</h4>
                <p className="font-para text-slate-500 dark:text-slate-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PackageDetails;


import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import { HiSearch, HiCalendar, HiUsers } from 'react-icons/hi';
import { destinations } from '../../data/destinations';
import Button from '../ui/Button';

const Hero = () => {
  const [bookingData, setBookingData] = useState({
    destination: '',
    date: '',
    travelers: 1
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleExplore = () => {
    const { destination, date, travelers } = bookingData;
    if (!destination || !date || !travelers) {
      alert("Please select a destination, date, and number of travelers to continue.");
      return;
    }
    const destinationSection = document.getElementById('destinations');
    if (destinationSection) {
      destinationSection.scrollIntoView({ behavior: 'smooth' });
    }

    console.log("Searching for:", bookingData);
  };

  return (
    <section className="relative min-h-[calc(100vh-76px)] flex items-center overflow-hidden bg-slate-900 py-12 md:py-0">
      
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.pinimg.com/1200x/29/ad/b3/29adb3d01648148b2c4b2326db4e7ab8.jpg" 
          className="w-full h-full object-cover opacity-90"
          alt="Travel Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/40 to-slate-950/90 md:bg-gradient-to-r md:from-slate-950/90 md:to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="max-w-3xl mx-auto md:mx-0 text-center md:text-left"
        >
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 drop-shadow-2xl">
            Explore the World, <br className="hidden sm:block" />
            <span className="text-brand-secondary">One Journey</span> at a Time
          </h1>
          
          <p className="font-para text-base sm:text-lg md:text-xl text-slate-200 mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Plan your next escape with ease. Discover hidden gems, popular tours, and exclusive travel packages designed to create lifelong memories.
          </p>

          <div className="bg-white/10 backdrop-blur-2xl p-3 rounded-[2.5rem] border border-white/20 shadow-2xl max-w-4xl mx-auto md:mx-0">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
              <div className="p-4 bg-white dark:bg-slate-800 rounded-3xl flex items-center gap-3 transition-all focus-within:ring-2 focus-within:ring-brand-primary h-full">
                <HiSearch className="text-brand-primary w-6 h-6 flex-shrink-0" />
                <div className="flex flex-col flex-1 text-left overflow-hidden">
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-body tracking-wider">Destination</span>
                  <select 
                    name="destination"
                    value={bookingData.destination}
                    onChange={handleChange}
                    className="bg-transparent border-none p-0 focus:ring-0 font-body text-sm font-bold text-slate-900 dark:text-white w-full cursor-pointer appearance-none"
                  >
                    <option value="" className="dark:bg-slate-800">Select Destination</option>
                    {destinations.map((dest) => (
                      <option key={dest.id} value={dest.name} className="dark:bg-slate-800">
                        {dest.name}, {dest.country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="p-4 bg-white dark:bg-slate-800 rounded-3xl flex items-center gap-3 transition-all focus-within:ring-2 focus-within:ring-brand-primary h-full">
                <HiCalendar className="text-brand-primary w-6 h-6 flex-shrink-0" />
                <div className="flex flex-col flex-1 text-left">
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-body tracking-wider">Travel Date</span>
                  <input 
                    type="date" 
                    name="date"
                    value={bookingData.date}
                    onChange={handleChange}
                    className="bg-transparent border-none p-0 focus:ring-0 font-body text-sm font-bold text-slate-900 dark:text-white w-full cursor-pointer [color-scheme:light] dark:[color-scheme:dark]" 
                  />
                </div>
              </div>
              <div className="p-4 bg-white dark:bg-slate-800 rounded-3xl flex items-center gap-3 transition-all focus-within:ring-2 focus-within:ring-brand-primary h-full">
                <HiUsers className="text-brand-primary w-6 h-6 flex-shrink-0" />
                <div className="flex flex-col flex-1 text-left">
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-body tracking-wider">Travelers</span>
                  <input 
                    type="number" 
                    name="travelers"
                    min="1"
                    value={bookingData.travelers}
                    onChange={handleChange}
                    placeholder="No. of people" 
                    className="bg-transparent border-none p-0 focus:ring-0 font-body text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 w-full" 
                  />
                </div>
              </div>
              <Button 
                variant="primary" 
                onClick={handleExplore}
                className="h-full rounded-3xl py-4 md:py-0 text-lg font-bold shadow-xl shadow-brand-primary/30 w-full flex items-center justify-center"
              >
                Explore Now
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

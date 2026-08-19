
import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import Button from '../ui/Button';

const stats = [
  { label: "Happy Travelers", value: "10K+" },
  { label: "Destinations", value: "500+" },
  { label: "Travel Packages", value: "100+" },
  { label: "Support", value: "24/7" },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src="https://i.pinimg.com/736x/44/4b/12/444b12c38f701ee6329fb77c36130009.jpg" 
                className="w-full h-[400px] md:h-[550px] object-cover" 
                alt="Travel Experience" 
              />
            </div>
            <div className="absolute -top-6 -right-4 md:-top-10 md:-right-10 z-20 bg-brand-secondary p-5 md:p-8 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <p className="text-white font-heading text-3xl md:text-5xl font-black leading-none">15+</p>
              <p className="text-white/90 font-body text-[10px] md:text-xs font-bold uppercase tracking-widest mt-1">
                Years of <br /> Experience
              </p>
            </div>

            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-brand-primary/10 rounded-full blur-3xl -z-0"></div>
          </motion.div>
          <div className="w-full lg:w-1/2 space-y-8">
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="text-brand-primary font-body font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
                Our Story
              </span>
              <h2 className="font-heading text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                Travel Experience <br />
                <span className="text-brand-primary">Built Over Decades</span>
              </h2>
              <p className="font-para text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8">
                We believe that travel is not just about visiting new places, but about creating stories that last a lifetime. Our team of experts works tirelessly to curate the finest destinations and seamless itineraries.
              </p>
            </motion.div>
            
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="grid grid-cols-2 gap-y-10 gap-x-6 mb-12"
            >
              {stats.map((stat, i) => (
                <div key={i} className="border-l-4 border-brand-primary/20 pl-6 hover:border-brand-primary transition-colors duration-300">
                  <p className="text-3xl md:text-4xl font-black text-brand-primary font-heading">
                    {stat.value}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 font-body font-bold text-xs uppercase tracking-widest mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Button 
                variant="primary" 
                className="px-12 py-5 text-lg font-bold shadow-xl shadow-brand-primary/20 rounded-2xl hover:scale-105 transition-transform"
              >
                Learn More
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

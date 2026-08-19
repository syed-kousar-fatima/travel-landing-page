
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiClock, HiOutlineArrowLeft, HiChevronDown } from 'react-icons/hi';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import { destinations } from '../../data/destinations';

const Contact = ({ onBack }) => {
  const contactInfo = [
    { icon: HiLocationMarker, title: "Address", detail: "123,Madhapur,Hyderabad", sub: "Madhapur, Hyderabad" },
    { icon: HiPhone, title: "Phone", detail: "+91 9876543210", sub: "Available for calls 24/7" },
    { icon: HiMail, title: "Email", detail: "support@travelgo.com", sub: "We respond within 24 hours" },
    { icon: HiClock, title: "Working Hours", detail: "Mon - Sat: 9:00 AM - 6:00 PM", sub: "Sunday: Closed" },
  ];

  return (
    <section className="min-h-screen bg-white dark:bg-slate-950 pt-10 pb-24 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand-primary font-bold mb-12 transition-all group"
        >
          <HiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <motion.div 
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="mb-16"
        >
          <h1 className="font-heading text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-4">
            Get in <span className="text-brand-primary">Touch</span>
          </h1>
          <p className="font-para text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            We'd love to help you plan your next adventure. Contact our travel experts today.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
        >
          <div className="space-y-12">
            <motion.div variants={fadeInUp} className="space-y-4">
              <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white">
                Let's Plan Your Next Adventure
              </h2>
              <p className="font-para text-slate-600 dark:text-slate-400 leading-relaxed">
                Whether you're dreaming of tropical beaches, mountain escapes, or cultural discoveries, our travel specialists are here to help.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {contactInfo.map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-brand-primary/10 text-brand-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="font-body text-sm font-bold text-brand-primary mt-1">{item.detail}</p>
                    <p className="font-para text-xs text-slate-400 mt-0.5">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div variants={fadeInUp} className="pt-8 border-t border-slate-100 dark:border-slate-800">
              <p className="font-heading font-bold text-slate-900 dark:text-white mb-6">Follow our journey</p>
              <div className="flex gap-4">
                {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                  <a key={i} href="#" className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-brand-primary hover:text-white transition-all shadow-sm">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
          <motion.div 
            variants={fadeInUp}
            className="bg-slate-50 dark:bg-slate-900 p-8 md:p-12 rounded-[3rem] shadow-xl border border-white dark:border-slate-800 transition-colors"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-2">Full Name</label>
                  <Input placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-2">Email Address</label>
                  <Input type="email" placeholder="john@example.com" required />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-2">Destination Interest</label>
                  <div className="relative">
                    <select className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 font-para text-sm text-slate-900 dark:text-white appearance-none focus:ring-2 focus:ring-brand-primary outline-none transition-all">
                      <option value="">Select a place</option>
                      {destinations.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                    </select>
                    <HiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-2">Subject</label>
                  <Input placeholder="Booking Inquiry" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-2">Message</label>
                <textarea 
                  rows="4"
                  placeholder="Tell us about your travel plans..."
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 font-para text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                ></textarea>
              </div>

              <Button variant="primary" className="w-full py-5 text-lg font-bold rounded-2xl shadow-xl shadow-brand-primary/20 hover:scale-[1.02] transition-transform">
                Send Message
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

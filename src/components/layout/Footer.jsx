
import { HiMail, HiPhone, HiLocationMarker, HiGlobe } from 'react-icons/hi';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
     
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-brand-primary p-1.5 rounded-lg">
                <HiGlobe className="text-white w-6 h-6" />
              </div>
              <span className="font-heading text-2xl font-black tracking-tighter text-slate-900 dark:text-white">
                Travel<span className="text-brand-secondary">Go</span>
              </span>
            </div>
            
            <p className="font-para text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
              Making your travel dreams a reality since 2010. Explore the world's most beautiful destinations with our premium packages and expert guidance.
            </p>
            
            <div className="flex gap-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 shadow-sm text-brand-primary hover:bg-brand-primary hover:text-white transition-all duration-300 border border-slate-100 dark:border-slate-800"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-6">Quick Links</h4>
            <ul className="space-y-4 font-body text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Destinations</a></li>
              <li><a href="#packages" className="hover:text-brand-primary transition-colors">Special Packages</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors">About Company</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Travel Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-6">Destinations</h4>
            <ul className="space-y-4 font-body text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Thailand Adventure</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Bali Nature Escape</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Maldives Luxury</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Paris Experience</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-6">Contact Us</h4>
            <ul className="space-y-5 font-body text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
                  <HiPhone className="w-4 h-4" />
                </div>
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
                  <HiMail className="w-4 h-4" />
                </div>
                <span>support@travelgo.com</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
                  <HiLocationMarker className="w-4 h-4" />
                </div>
                <span>123,Madhapur,Hyderabad</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="font-para text-xs text-slate-500 dark:text-slate-400 tracking-wide">
            © {currentYear} TravelGo. All rights reserved. Designed for the modern explorer.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

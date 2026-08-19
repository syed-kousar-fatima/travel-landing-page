
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMail, HiLockClosed, HiUser, HiArrowRight, HiGlobe, HiOutlineArrowLeft } from 'react-icons/hi';
import { FaGoogle } from 'react-icons/fa';
import Button from '../ui/Button';
import Input from '../ui/Input';

const Auth = ({ onBack }) => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleAuth = () => setIsLogin(!isLogin);

  return (
    <section className="min-h-screen relative flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 transition-colors duration-500">
      
      <button 
        onClick={onBack}
        className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand-primary font-body font-bold transition-all z-50 group"
      >
        <div className="p-2 rounded-full bg-white dark:bg-slate-900 shadow-md group-hover:bg-brand-primary group-hover:text-white transition-all">
          <HiOutlineArrowLeft className="w-5 h-5" />
        </div>
        <span className="hidden sm:inline">Back to Home</span>
      </button>

      <div className="max-w-5xl w-full bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px] border border-slate-100 dark:border-slate-800 transition-colors">
        
        <div className="w-full md:w-1/2 relative bg-brand-primary p-10 md:p-12 flex flex-col justify-between overflow-hidden">
    
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-secondary/20 rounded-full -ml-10 -mb-10 blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-12">
              <div className="bg-white p-1.5 rounded-lg shadow-lg">
                <HiGlobe className="text-brand-primary w-6 h-6" />
              </div>
              <span className="font-heading text-2xl font-black tracking-tighter text-white">
                Travel<span className="text-brand-secondary">Go</span>
              </span>
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight">
              {isLogin ? "Welcome Back, Explorer!" : "Start Your Journey With Us"}
            </h2>
            <p className="font-para text-white/80 mt-6 text-lg leading-relaxed">
              {isLogin 
                ? "Login to access your saved destinations and personalized travel itineraries." 
                : "Create an account to unlock exclusive travel deals and world-class tours."}
            </p>
          </div>

          <div className="relative z-10 mt-12">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-brand-primary object-cover" 
                  src={`https://i.pravatar.cc/100?u=${i + 10}`} 
                  alt="user" 
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-brand-secondary flex items-center justify-center text-white text-xs font-bold border-2 border-brand-primary">
                +2k
              </div>
            </div>
            <p className="text-white/70 text-sm mt-3 font-body font-semibold uppercase tracking-wider">Join 10,000+ travelers worldwide</p>
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-14 flex flex-col justify-center relative bg-white dark:bg-slate-900 transition-colors">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <div className="mb-10 text-center md:text-left">
                <h3 className="font-heading text-3xl font-bold text-slate-900 dark:text-white">
                  {isLogin ? "Sign In" : "Create Account"}
                </h3>
                <p className="font-para text-slate-500 dark:text-slate-400 mt-2">
                  {isLogin ? "Enter your details to continue your adventure." : "Fill in the information below to get started."}
                </p>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                {!isLogin && (
                  <Input 
                    icon={HiUser} 
                    type="text" 
                    placeholder="Full Name" 
                    required 
                  />
                )}
                <Input 
                  icon={HiMail} 
                  type="email" 
                  placeholder="Email Address" 
                  required 
                />
                <Input 
                  icon={HiLockClosed} 
                  type="password" 
                  placeholder="Password" 
                  required 
                />

                {isLogin && (
                  <div className="flex justify-end">
                    <button className="text-sm font-body font-bold text-brand-primary hover:text-brand-secondary transition-colors">
                      Forgot Password?
                    </button>
                  </div>
                )}

                <Button variant="primary" className="w-full py-4 text-lg font-bold shadow-xl shadow-brand-primary/20 flex items-center justify-center gap-2 group mt-4">
                  {isLogin ? "Sign In" : "Register Now"}
                  <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Button>

                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-100 dark:border-slate-800"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white dark:bg-slate-900 text-slate-400 font-para">Or continue with</span>
                  </div>
                </div>

                <button className="w-full py-3.5 px-4 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-body font-bold text-slate-700 dark:text-slate-300">
                  <FaGoogle className="text-red-500 w-5 h-5" />
                  Google Account
                </button>
              </form>

              <p className="text-center mt-10 font-para text-slate-600 dark:text-slate-400">
                {isLogin ? "Don't have an account?" : "Already a member?"}{" "}
                <button 
                  onClick={toggleAuth}
                  className="text-brand-primary font-bold hover:underline ml-1 transition-all"
                >
                  {isLogin ? "Register here" : "Login here"}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Auth;

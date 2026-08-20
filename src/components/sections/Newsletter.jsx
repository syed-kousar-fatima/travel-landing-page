import React from 'react';
import { HiOutlineMail } from 'react-icons/hi';

const Newsletter = () => {
  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-8 md:p-12 rounded-3xl flex flex-col md:flex-row items-center gap-8 shadow-sm">
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2">Subscribe to our Newsletter</h3>
          <p className="text-muted-light dark:text-muted-dark">Get weekly sustainability tips and EcoSaaS product updates.</p>
        </div>
        <form className="w-full md:w-auto flex gap-2">
          <div className="relative flex-1 md:w-64">
            <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-light" />
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark outline-none focus:ring-2 focus:ring-primary-light" 
            />
          </div>
          <button className="bg-primary-light text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all">
            Join
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;

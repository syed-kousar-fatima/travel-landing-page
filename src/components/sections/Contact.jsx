import React from 'react';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import SectionTitle from '../common/SectionTittle';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-surface-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <SectionTitle 
            subtitle="Contact Us"
            title="Let's Build a Sustainable Future Together"
            description="Have questions about our platform or want to see a live demo? Our team of sustainability experts is here to help."
          />
          
          <div className="space-y-8 mt-12">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-primary-light/10 flex items-center justify-center rounded-2xl text-primary-light">
                <HiOutlineMail size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-light">Email us at</p>
                <p className="text-xl font-bold">hello@ecosaas.com</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-accent-light/10 flex items-center justify-center rounded-2xl text-accent-light">
                <HiOutlinePhone size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-light">Call us at</p>
                <p className="text-xl font-bold">+91 9876543210</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-secondary-light/10 flex items-center justify-center rounded-2xl text-secondary-light">
                <HiOutlineLocationMarker size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-muted-light">Visit our office</p>
                <p className="text-xl font-bold">123 Madhapur, Hyderabad.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-surface-dark p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-border-light dark:border-border-dark">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-light ml-1">Your Name</label>
                <input type="text" placeholder="Enter Your Name" className="w-full px-6 py-4 rounded-2xl bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark outline-none focus:ring-2 focus:ring-primary-light" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-light ml-1">Email Address</label>
                <input type="email" placeholder="Enter Your Email" className="w-full px-6 py-4 rounded-2xl bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark outline-none focus:ring-2 focus:ring-primary-light" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-muted-light ml-1">Subject</label>
              <input type="text" placeholder="How can we help?" className="w-full px-6 py-4 rounded-2xl bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark outline-none focus:ring-2 focus:ring-primary-light" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-muted-light ml-1">Message</label>
              <textarea rows="5" placeholder="Tell us about your project..." className="w-full px-6 py-4 rounded-2xl bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark outline-none focus:ring-2 focus:ring-primary-light resize-none" />
            </div>
            <button className="w-full bg-[#064E3B] text-white py-5 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary-light/20">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

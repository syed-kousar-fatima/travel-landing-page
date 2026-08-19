
import { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { HiMail } from 'react-icons/hi';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.match(/^\S+@\S+\.\S+$/)) {
      setStatus('Please enter a valid email address.');
      return;
    }
    setStatus('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto bg-brand-primary rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/20 rounded-full -ml-20 -mb-20 blur-3xl"></div>

        <div className="relative z-10 space-y-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Get Special Travel Offers
          </h2>
          <p className="font-para text-white/80 text-lg max-w-xl mx-auto">
            Subscribe to our newsletter and receive the latest travel news and exclusive deals directly in your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <Input 
              icon={HiMail} 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
            <Button variant="secondary" className="px-12 py-4 whitespace-nowrap">Subscribe Now</Button>
          </form>
          {status && <p className="text-white text-sm font-body animate-pulse">{status}</p>}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

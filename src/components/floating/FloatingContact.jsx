import React, { useState } from 'react';
import { MessageCircle, X, Phone, Mail, Calendar } from 'lucide-react';

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    { icon: Phone, label: 'Call Us', href: 'tel:+1234567890', color: 'bg-blue-500' },
    { icon: Mail, label: 'Email', href: 'mailto:hello@ecosaas.com', color: 'bg-red-500' },
    { icon: Calendar, label: 'Book Demo', href: '#', color: 'bg-primary-light dark:bg-primary-dark' },
  ];

  return (
    <div className="fixed bottom-24 right-8 z-50 flex flex-col items-end gap-4">
      {isOpen && (
        <div className="flex flex-col gap-3 mb-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {contactOptions.map((option, index) => (
            <a
              key={index}
              href={option.href}
              className="flex items-center gap-3 group"
            >
              <span className="bg-white dark:bg-surface-dark px-3 py-1.5 rounded-lg shadow-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity border border-border-light dark:border-border-dark">
                {option.label}
              </span>
              <div className={`${option.color} p-3 rounded-full text-white shadow-lg hover:scale-110 transition-transform`}>
                <option.icon size={20} />
              </div>
            </a>
          ))}
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-text-light dark:bg-text-dark text-white dark:text-background-dark p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};

export default FloatingContact;


import { HiArrowUp, HiChat } from 'react-icons/hi';
import { useState, useEffect } from 'react';

const FloatingActions = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      if (window.scrollY > 500) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };


    window.addEventListener('scroll', toggleVisible);

    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
      <a 
        href="https://wa.me/yournumber" 
        target="_blank"
        rel="noreferrer"
        className="p-4 bg-green-500 text-white rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        <HiChat className="w-6 h-6" />
      </a>
      {visible && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-4 bg-brand-primary text-white rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce"
        >
          <HiArrowUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default FloatingActions;


export const fadeInUp = {
  initial: { 
    opacity: 0, 
    y: 30 
  },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};
export const slideInRight = {
  initial: { 
    x: '100%',
    opacity: 0 
  },
  animate: { 
    x: 0,
    opacity: 1,
    transition: { 
      type: 'spring', 
      damping: 25, 
      stiffness: 200 
    }
  },
  exit: { 
    x: '100%',
    opacity: 0,
    transition: { 
      duration: 0.3,
      ease: "easeInOut"
    }
  }
};

export const hoverScale = {
  whileHover: { 
    scale: 1.03,
    y: -8,
    transition: { 
      duration: 0.4, 
      ease: "easeOut" 
    }
  },
  whileTap: { 
    scale: 0.97 
  }
};
export const zoomIn = {
  initial: { 
    scale: 1.1, 
    opacity: 0 
  },
  animate: { 
    scale: 1, 
    opacity: 1,
    transition: { 
      duration: 1.2, 
      ease: "easeOut" 
    }
  }
};

export const floating = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};
export const viewportSettings = {
  once: true,
  amount: 0.2
};

import { animateScroll as scroll } from 'react-scroll';

export const scrollToTop = () => {
  scroll.scrollToTop({
    duration: 500,
    smooth: 'easeInOutQuart'
  });
};

export const calculateImpact = (value, multiplier) => {
  return value * multiplier;
};

export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};


import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider. Ensure your app is wrapped in <ThemeProvider> in App.jsx or main.jsx.');
  }

  return context;
};

export default useTheme;

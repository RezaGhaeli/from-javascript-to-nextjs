import { createContext, useContext } from 'react';

export const ThemeContext = createContext(null);

// A custom hook: a shorter, safer way for any component to read the theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used inside a ThemeContext.Provider');
  }
  return context;
};

import React, { createContext, useContext } from 'react';

export const Colors = {
  primary: '#00AA13',
  primaryForeground: '#FFFFFF',
  background: '#F5F5F5',
  input: '#E5E7EB',
  mutedForeground: '#6B7280',
  foreground: '#374151',
  card: '#FFFFFF',
  cardForeground: '#000000',
  border: '#E5E7EB',
};

export const Typography = {
  title: {
    fontSize: 24,
    fontWeight: 'bold' as const,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.mutedForeground,
  },
  button: {
    fontWeight: 'bold' as const,
    fontSize: 16,
  },
};

const ThemeContext = createContext({ Colors, Typography });

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  return (
    <ThemeContext.Provider value={{ Colors, Typography }}>
      {children}
    </ThemeContext.Provider>
  );
};
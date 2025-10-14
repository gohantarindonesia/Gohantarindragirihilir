// src/constants/theme.ts
import React, { createContext, useContext } from 'react';

/**
 * Palet warna baru berdasarkan Bobo Food Delivery UI Kit.
 */
export const Colors = {
  primary: '#FFC107',        // Kuning utama dari Figma
  primaryForeground: '#FFFFFF', // Teks putih untuk kontras di atas warna primer
  secondary: '#212121',       // Warna gelap untuk teks dan aksen penting
  background: '#F8F9FA',     // Abu-abu sangat terang untuk latar belakang layar
  surface: '#FFFFFF',         // Putih untuk permukaan kartu (card) dan modal
  text: '#212121',            // Warna teks utama
  muted: '#6c757d',          // Warna untuk teks sekunder atau yang tidak begitu penting
  border: '#E0E0E0',         // Warna untuk garis pemisah dan border
  error: '#D32F2F',           // Merah untuk notifikasi error
  success: '#388E3C',         // Hijau untuk notifikasi sukses
};

/**
 * Skala tipografi baru yang terinspirasi dari UI Kit.
 * Anda mungkin perlu menginstal font 'Manrope' di proyek React Native Anda secara terpisah.
 */
export const Typography = {
  h1: {
    // fontFamily: 'Manrope-Bold', // contoh
    fontSize: 32,
    fontWeight: 'bold' as const,
    color: Colors.text,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: Colors.text,
  },
  h3: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.text,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    color: Colors.text,
  },
  caption: {
    fontSize: 12,
    color: Colors.muted,
  },
  button: {
    fontWeight: 'bold' as const,
    fontSize: 16,
  },
};

// Konteks tema tidak berubah, hanya nilainya yang diperbarui
const ThemeContext = createContext({ Colors, Typography });

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeContext.Provider value={{ Colors, Typography }}>
      {children}
    </ThemeContext.Provider>
  );
};

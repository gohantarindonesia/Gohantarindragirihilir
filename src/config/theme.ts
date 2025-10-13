import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

// Palet Warna GoHantar Indonesia
// Referensi: Warna-warna ini terinspirasi dari branding Gojek.
const colors = {
  primary: '#00AA13', // Gojek Green
  secondary: '#EF2D56', // Gojek Red (untuk aksi penting/promo)
  tertiary: '#00AED6', // Gojek Blue (untuk info atau layanan sekunder)
  background: '#FFFFFF', // Latar belakang utama aplikasi
  surface: '#FFFFFF', // Warna untuk card, sheet, menu
  surfaceVariant: '#F5F5F5', // Latar belakang alternatif (misal: untuk field input)
  text: '#1C1C1C', // Warna teks utama
  onSurface: '#1C1C1C', // Warna teks di atas surface
  placeholder: '#A0A0A0', // Warna untuk placeholder text
  error: '#B00020',
  notification: '#EF2D56',
};

// Konfigurasi Font (React Native Paper akan otomatis menggunakan font sistem terbaik)
// Kita hanya perlu mendefinisikan varian font sesuai Material Design 3.
const fonts = {
  ...DefaultTheme.fonts,
  // Anda bisa menimpa font family di sini jika sudah meng-install custom font
  // contoh: bodyLarge: { ...DefaultTheme.fonts.bodyLarge, fontFamily: 'GojekSans-Regular' }
};

// Gabungkan semua menjadi satu objek tema
export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...colors,
  },
  fonts: fonts,
  // Anda juga bisa menimpa properti lain di sini
  // roundness: 8, // untuk membuat sudut komponen lebih bulat
};

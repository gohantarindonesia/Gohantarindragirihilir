import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../constants/theme'; // 1. Impor hook tema

interface ButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle; // Menggunakan tipe yang lebih spesifik
  textStyle?: TextStyle;
}

/**
 * Komponen Tombol yang sekarang terintegrasi dengan tema aplikasi.
 * Warnanya akan otomatis berubah jika Anda mengubah nilai di theme.ts.
 */
const Button = ({ title, onPress, style, textStyle }: ButtonProps) => {
  // 2. Mengambil nilai warna dan tipografi dari tema
  const { Colors, Typography } = useTheme();

  // 3. Mendefinisikan gaya secara dinamis menggunakan nilai dari tema
  const buttonStyle: ViewStyle = {
    backgroundColor: Colors.primary, // Menggunakan warna primer dari tema
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2, // Menambah sedikit bayangan untuk tampilan Android
  };

  const buttonTextStyle: TextStyle = {
    ...Typography.button, // Menggunakan gaya teks tombol dari tema
    color: Colors.primaryForeground, // Menggunakan warna teks yang sesuai untuk primer
  };

  return (
    <TouchableOpacity style={[buttonStyle, style]} onPress={onPress}>
      <Text style={[buttonTextStyle, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;

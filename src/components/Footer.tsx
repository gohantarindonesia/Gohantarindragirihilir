import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Typography } from '../constants/theme';

// Definisikan tipe untuk props
interface FooterProps {
  onLoginPress: () => void;
  onRegisterPress: () => void;
  onMapPress: () => void; // <-- Tambahkan prop untuk peta
}

const Footer = ({ onLoginPress, onRegisterPress, onMapPress }: FooterProps) => {
  return (
    <View style={styles.footer}>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={onLoginPress}>
          <Text style={[styles.buttonText, styles.primaryButtonText]}>Masuk</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={onRegisterPress}>
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>Belum ada akun? Daftar dulu</Text>
        </TouchableOpacity>
        {/* Tombol baru untuk peta */}
        <TouchableOpacity style={[styles.button, styles.mapButton]} onPress={onMapPress}>
          <Text style={[styles.buttonText, styles.mapButtonText]}>Lihat Peta</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.creditTextContainer}>
        <Text style={styles.creditTextSmall}>from</Text>
        <Text style={styles.creditTextLarge}>CENDIKIAWAN STUDIO INDRAGIRI</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    paddingBottom: 16,
    paddingHorizontal: 16, // Tambahkan padding agar tombol tidak menempel di tepi
  },
  buttonContainer: {
    marginBottom: 32,
  },
  button: {
    width: '100%',
    height: 48,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  mapButton: { // Style untuk tombol peta
    backgroundColor: Colors.muted,
  },
  buttonText: {
    ...Typography.button,
  },
  primaryButtonText: {
    color: Colors.primaryForeground,
  },
  secondaryButtonText: {
    color: Colors.primary,
  },
  mapButtonText: { // Style untuk teks tombol peta
    color: Colors.foreground,
  },
  creditTextContainer: {
    alignItems: 'center',
  },
  creditTextSmall: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  creditTextLarge: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
});

export default Footer;

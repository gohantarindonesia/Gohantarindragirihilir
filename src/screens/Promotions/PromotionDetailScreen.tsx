import React from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';

/**
 * Layar untuk menampilkan detail dari sebuah promosi atau voucher.
 */
const PromotionDetailScreen = ({ route, navigation }: any) => {
  // Data promosi akan diterima melalui parameter navigasi
  // const { promotion } = route.params;
  const promotion = {
    id: 'promo1',
    code: 'GOPAYHEMAT',
    title: 'Cashback 20% GoPay',
    description: 'Maks. cashback Rp 10.000 untuk semua transaksi.',
    terms: [
      'Berlaku hingga 31 Desember 2024.',
      'Minimum transaksi Rp 50.000.',
      'Hanya berlaku untuk pembayaran dengan GoPay.',
      'Tidak dapat digabungkan dengan promo lain.',
      'Berlaku di semua merchant GoFood.',
    ],
  };

  const handleUsePromotion = () => {
    console.log(`Menggunakan promo: ${promotion.code}`);
    // Logika untuk menerapkan promo atau navigasi ke halaman yang relevan
    // navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>{promotion.title}</Text>
          <Text style={styles.description}>{promotion.description}</Text>
        </View>

        <View style={styles.codeContainer}>
          <Text style={styles.codeLabel}>KODE PROMO</Text>
          <Text style={styles.codeText}>{promotion.code}</Text>
        </View>

        <View style={styles.termsContainer}>
          <Text style={styles.termsTitle}>Syarat & Ketentuan</Text>
          {promotion.terms.map((term, index) => (
            <Text key={index} style={styles.termItem}>• {term}</Text>
          ))}
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button title="Gunakan Sekarang" onPress={handleUsePromotion} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContainer: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: Colors.mutedForeground,
    textAlign: 'center',
    marginTop: 8,
  },
  codeContainer: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  codeLabel: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  codeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 8,
    letterSpacing: 2,
  },
  termsContainer: {
    marginBottom: 32,
  },
  termsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 16,
  },
  termItem: {
    fontSize: 16,
    color: Colors.mutedForeground,
    marginBottom: 8,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.background,
  },
});

export default PromotionDetailScreen;

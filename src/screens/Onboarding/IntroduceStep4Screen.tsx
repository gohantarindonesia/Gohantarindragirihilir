import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';

/**
 * Layar Langkah 4 (terakhir) dalam alur perkenalan (Onboarding).
 * Mengajak pengguna untuk memulai menggunakan aplikasi.
 */
const IntroduceStep4Screen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Siap Memulai Petualangan?</Text>
        <Text style={styles.subtitle}>Jelajahi Semua Layanan</Text>
        <Text style={styles.description}>
          Mari kita mulai! Daftar atau masuk untuk menikmati semua kemudahan
          yang telah kami siapkan untuk Anda.
        </Text>
      </View>
      <Button
        title="Mulai Sekarang"
        onPress={() => navigation.navigate('SetProfile')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'space-between',
    padding: 24,
  },
  content: {
    alignItems: 'center',
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
});

export default IntroduceStep4Screen;

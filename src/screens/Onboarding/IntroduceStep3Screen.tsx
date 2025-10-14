import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';

/**
 * Layar Langkah 3 dalam alur perkenalan (Onboarding).
 * Menampilkan fitur atau nilai jual ketiga dari aplikasi.
 */
const IntroduceStep3Screen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Aman dan Terpercaya</Text>
        <Text style={styles.subtitle}>Keamanan adalah Prioritas</Text>
        <Text style={styles.description}>
          Transaksi Anda dilindungi dengan sistem keamanan canggih, memberikan
          ketenangan pikiran dalam setiap aktivitas.
        </Text>
      </View>
      <Button
        title="Lanjut"
        onPress={() => navigation.navigate('IntroduceStep4')}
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

export default IntroduceStep3Screen;

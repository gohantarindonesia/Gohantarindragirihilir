import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';

/**
 * Layar Langkah 2 dalam alur perkenalan (Onboarding).
 * Menampilkan fitur atau nilai jual kedua dari aplikasi.
 */
const IntroduceStep2Screen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Kemudahan dalam Genggaman</Text>
        <Text style={styles.subtitle}>Fitur Unggulan #2</Text>
        <Text style={styles.description}>
          Jelajahi ribuan layanan, mulai dari transportasi, makanan, hingga pembayaran,
          semuanya hanya dengan beberapa ketukan.
        </Text>
      </View>
      <Button
        title="Lanjut"
        onPress={() => navigation.navigate('IntroduceStep3')}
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

export default IntroduceStep2Screen;

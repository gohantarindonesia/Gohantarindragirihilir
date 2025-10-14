import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';

/**
 * Layar Langkah 1 dalam alur perkenalan (Onboarding).
 * Menampilkan fitur atau nilai jual pertama dari aplikasi.
 */
const IntroduceStep1Screen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Selamat Datang di SuperApp!</Text>
        <Text style={styles.subtitle}>Fitur Unggulan #1</Text>
        <Text style={styles.description}>
          Penjelasan singkat dan menarik tentang mengapa fitur ini luar biasa dan
          bagaimana fitur ini akan membantu kehidupan pengguna sehari-hari.
        </Text>
      </View>
      <Button
        title="Lanjut"
        onPress={() => navigation.navigate('IntroduceStep2')}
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

export default IntroduceStep1Screen;

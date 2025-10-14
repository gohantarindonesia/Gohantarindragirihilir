import React from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { ShieldCheck } from 'lucide-react-native';

/**
 * Layar untuk mengatur otentikasi biometrik (Touch ID/Face ID).
 */
const SetTouchIdScreen = ({ navigation }: any) => {

  const handleEnableTouchId = () => {
    // Di sini akan ada logika untuk berinteraksi dengan native API (mis: react-native-keychain)
    console.log('Mencoba memindai Touch ID...');

    // Simulasi proses pemindaian
    setTimeout(() => {
      console.log('Pemindaian berhasil!');
      Alert.alert('Berhasil', 'Touch ID telah berhasil diaktifkan.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    }, 2000);
  };

  const handleSkip = () => {
    console.log('Pengguna melewati langkah ini.');
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <ShieldCheck size={80} color={Colors.primary} />
        <Text style={styles.title}>Aktifkan Touch ID</Text>
        <Text style={styles.description}>
          Gunakan sidik jari Anda untuk masuk ke aplikasi dengan lebih cepat dan
          aman. Anda tidak perlu mengetik kata sandi lagi.
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={handleEnableTouchId}>
            <Text style={styles.buttonText}>Aktifkan Sekarang</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.buttonSkip]} onPress={handleSkip}>
            <Text style={[styles.buttonText, styles.buttonSkipText]}>Lewati untuk Sekarang</Text>
        </TouchableOpacity>
      </View>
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
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginTop: 24,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: Colors.mutedForeground,
    textAlign: 'center',
    maxWidth: '90%',
  },
  actions: {
    marginBottom: 24,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonSkip: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  buttonSkipText: {
    color: Colors.foreground,
  }
});

export default SetTouchIdScreen;

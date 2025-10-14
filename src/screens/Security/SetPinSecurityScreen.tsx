import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { KeyRound } from 'lucide-react-native';

/**
 * Layar untuk mengatur PIN keamanan aplikasi.
 */
const SetPinSecurityScreen = ({ navigation }: any) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const handleSetPin = () => {
    if (pin.length < 6) {
      Alert.alert('Error', 'PIN harus terdiri dari 6 digit.');
      return;
    }
    if (pin !== confirmPin) {
      Alert.alert('Error', 'PIN tidak cocok. Silakan coba lagi.');
      return;
    }

    console.log('PIN berhasil diatur!');
    Alert.alert('Berhasil', 'PIN keamanan Anda telah berhasil diatur.', [
      { text: 'OK', onPress: () => navigation.navigate('SetTouchId') },
    ]);
  };

  const isButtonDisabled = pin.length < 6 || confirmPin.length < 6 || pin !== confirmPin;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <KeyRound size={80} color={Colors.primary} />
          <Text style={styles.title}>Atur PIN Keamanan</Text>
          <Text style={styles.subtitle}>
            Buat 6 digit PIN untuk mengamankan akun dan transaksi Anda.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Masukkan 6 Digit PIN</Text>
          <TextInput
            style={styles.input}
            value={pin}
            onChangeText={setPin}
            placeholder="●●●●●●"
            placeholderTextColor={Colors.mutedForeground}
            keyboardType="number-pad"
            maxLength={6}
            secureTextEntry
            textAlign="center"
            letterSpacing={10}
          />

          <Text style={styles.label}>Konfirmasi PIN</Text>
          <TextInput
            style={styles.input}
            value={confirmPin}
            onChangeText={setConfirmPin}
            placeholder="●●●●●●"
            placeholderTextColor={Colors.mutedForeground}
            keyboardType="number-pad"
            maxLength={6}
            secureTextEntry
            textAlign="center"
            letterSpacing={10}
          />
        </View>

        <View style={styles.footer}>
            <TouchableOpacity
                style={[styles.button, isButtonDisabled && styles.buttonDisabled]}
                onPress={handleSetPin}
                disabled={isButtonDisabled}
            >
                <Text style={styles.buttonText}>Simpan PIN</Text>
            </TouchableOpacity>
        </View>
      </ScrollView>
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
    marginBottom: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginTop: 24,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.mutedForeground,
    textAlign: 'center',
    marginTop: 8,
  },
  form: {
    marginBottom: 32,
  },
  label: {
    fontSize: 16,
    color: Colors.foreground,
    marginBottom: 8,
  },
  input: {
    height: 60,
    backgroundColor: Colors.card,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.foreground,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 24,
  },
  footer: {},
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: Colors.muted,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SetPinSecurityScreen;

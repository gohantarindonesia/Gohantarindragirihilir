import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';

/**
 * Layar untuk verifikasi kode OTP (One-Time Password).
 */
const OtpVerificationScreen = ({ route, navigation }: any) => {
  const { phoneNumber } = route.params;
  const [otp, setOtp] = useState('' + '' + '' + '' + '' + '');
  const inputs = useRef<TextInput[]>([]);

  const handleVerify = () => {
    if (otp === '123456') { // Dummy verification logic
      Alert.alert('Sukses', 'Akun Anda telah berhasil diverifikasi.', [
        { text: 'OK', onPress: () => navigation.navigate('Main') },
      ]);
    } else {
      Alert.alert('Error', 'Kode OTP salah. Silakan coba lagi.');
    }
  };

  const handleResend = () => {
    Alert.alert('Info', `Kode OTP baru telah dikirimkan ke ${phoneNumber}.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Verifikasi Kode</Text>
        <Text style={styles.subtitle}>
          Masukkan 6 digit kode yang dikirimkan ke {phoneNumber}
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={otp}
          onChangeText={setOtp}
          placeholder="●●●●●●"
          placeholderTextColor={Colors.mutedForeground}
          keyboardType="number-pad"
          maxLength={6}
          textAlign="center"
          letterSpacing={10}
        />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, otp.length < 6 && styles.buttonDisabled]}
          onPress={handleVerify}
          disabled={otp.length < 6}
        >
          <Text style={styles.buttonText}>Verifikasi Kode</Text>
        </TouchableOpacity>
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Tidak menerima kode? </Text>
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendButtonText}>Kirim Ulang</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.mutedForeground,
    textAlign: 'center',
    maxWidth: '80%',
  },
  inputContainer: {
    marginBottom: 48,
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
    textAlign: 'center',
  },
  actions: {},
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
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  resendText: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  resendButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: 'bold',
  },
});

export default OtpVerificationScreen;

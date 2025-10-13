import React, { useState, useRef } from 'react';
import { View, StyleSheet, Alert, TextInput } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import Watermark from '../components/Watermark';

const OtpVerificationScreen = ({ route, navigation }: any) => {
  const { email } = route.params;
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const { colors } = useTheme();
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    if (isNaN(Number(text))) return; // Hanya izinkan angka
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Pindah ke input berikutnya
    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length !== 6) {
      Alert.alert('Error', 'Kode OTP harus 6 digit.');
      return;
    }
    setIsLoading(true);
    console.log(`Verifikasi OTP: ${code} untuk email: ${email}`);
    // Simulasi verifikasi berhasil
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('SetupProfile');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>Verifikasi Kode OTP</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Masukkan 6 digit kode yang dikirimkan ke {email}
        </Text>
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => inputs.current[index] = ref}
              style={[styles.otpInput, { borderColor: colors.primary }]}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleBackspace(e, index)}
              keyboardType="numeric"
              maxLength={1}
            />
          ))}
        </View>
        <Button 
          mode="contained" 
          onPress={handleVerify} 
          loading={isLoading} 
          disabled={isLoading}
          style={styles.button}
        >
          Verifikasi
        </Button>
        <Button onPress={() => {}} disabled={isLoading}>
          Kirim ulang kode
        </Button>
      </View>
      <Watermark />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  otpInput: {
    width: 45,
    height: 55,
    borderWidth: 2,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 8,
    marginBottom: 8,
  },
});

export default OtpVerificationScreen;

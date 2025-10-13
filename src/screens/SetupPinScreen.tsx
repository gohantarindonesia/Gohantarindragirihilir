import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
import { signIn } from '../store/authSlice'; // Kita akan dispatch signIn untuk menyelesaikan flow
import Watermark from '../components/Watermark';

const SetupPinScreen = ({ navigation }: any) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { colors } = useTheme();
  const dispatch = useDispatch<AppDispatch>();

  const handleFinish = () => {
    if (pin.length !== 6 || confirmPin.length !== 6) {
      Alert.alert('Error', 'PIN harus terdiri dari 6 digit.');
      return;
    }
    if (pin !== confirmPin) {
      Alert.alert('Error', 'PIN yang Anda masukkan tidak cocok.');
      return;
    }

    setIsLoading(true);
    console.log(`PIN berhasil dibuat: ${pin}`);
    
    // Simulasi penyimpanan PIN dan login otomatis
    setTimeout(() => {
      // Setelah semua selesai, kita tandai pengguna sebagai 'signed in'
      // Di aplikasi nyata, Anda mungkin memberikan token dummy
      dispatch(signIn({ email: 'user@gohantar.com', password: 'password' }));
      setIsLoading(false);
      // Pengguna sekarang akan diarahkan ke layar utama oleh AppNavigator
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>Buat PIN Keamanan</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          PIN ini akan digunakan untuk mengamankan transaksi Anda.
        </Text>
        
        <TextInput 
          label="Masukkan 6-Digit PIN"
          value={pin}
          onChangeText={setPin}
          style={styles.input}
          mode="outlined"
          secureTextEntry
          keyboardType="numeric"
          maxLength={6}
        />
        <TextInput 
          label="Konfirmasi 6-Digit PIN"
          value={confirmPin}
          onChangeText={setConfirmPin}
          style={styles.input}
          mode="outlined"
          secureTextEntry
          keyboardType="numeric"
          maxLength={6}
        />
        
        <Button 
          mode="contained" 
          onPress={handleFinish} 
          loading={isLoading} 
          disabled={isLoading}
          style={styles.button}
        >
          Selesai & Masuk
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
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 16,
  },
});

export default SetupPinScreen;

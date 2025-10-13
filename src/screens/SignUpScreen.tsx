import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
// Impor aksi `signUp` Anda di sini, misalnya:
// import { signUp } from '../store/authSlice';
import { TextInput, Button, Text, useTheme } from 'react-native-paper';
import Watermark from '../components/Watermark';

const SignUpScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { colors } = useTheme();

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Semua field harus diisi.');
      return;
    }
    setIsLoading(true);
    try {
      // Panggil aksi Redux untuk sign up di sini
      // await dispatch(signUp({ name, email, password })).unwrap();
      console.log('Mencoba mendaftar dengan:', { name, email, password });
      // Untuk sekarang, kita navigasi ke OTP sebagai simulasi
      navigation.navigate('OtpVerification', { email }); 
    } catch (error: any) {
      Alert.alert('Pendaftaran Gagal', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineLarge" style={styles.title}>Buat Akun Baru</Text>
        <TextInput 
          label="Nama Lengkap" 
          value={name} 
          onChangeText={setName} 
          style={styles.input} 
          mode="outlined"
        />
        <TextInput 
          label="Email" 
          value={email} 
          onChangeText={setEmail} 
          style={styles.input} 
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput 
          label="Password" 
          value={password} 
          onChangeText={setPassword} 
          style={styles.input} 
          mode="outlined"
          secureTextEntry 
        />
        <Button 
          mode="contained" 
          onPress={handleSignUp} 
          loading={isLoading} 
          disabled={isLoading}
          style={styles.button}
        >
          Daftar
        </Button>
        <Button 
          onPress={() => navigation.goBack()} 
          disabled={isLoading}
        >
          Sudah punya akun? Masuk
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
    padding: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginTop: 8,
    marginBottom: 8,
  },
});

export default SignUpScreen;

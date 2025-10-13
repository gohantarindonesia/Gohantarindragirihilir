import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { signIn } from '../store/authSlice';
import { AppDispatch } from '../store/store';
import { TextInput, Button, Text, useTheme } from 'react-native-paper';
import Watermark from '../components/Watermark'; // Impor Watermark

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { colors } = useTheme(); // Gunakan tema

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan password harus diisi.');
      return;
    }
    setIsLoading(true);
    try {
      await dispatch(signIn({ email, password })).unwrap();
    } catch (error: any) {
      Alert.alert('Login Gagal', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineLarge" style={styles.title}>Masuk</Text>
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
          onPress={handleLogin} 
          loading={isLoading} 
          disabled={isLoading}
          style={styles.button}
        >
          Masuk
        </Button>
        <Button 
          onPress={() => navigation.navigate('SignUp')} 
          disabled={isLoading}
        >
          Belum punya akun? Daftar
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

export default LoginScreen;
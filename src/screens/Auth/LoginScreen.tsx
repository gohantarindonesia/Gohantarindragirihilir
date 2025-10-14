
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { Apple, Fingerprint, Google } from 'lucide-react-native';

const LoginScreen = ({ navigation }: any) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = () => {
    if (phoneNumber.trim().length < 10) {
      Alert.alert('Error', 'Nomor telepon tidak valid.');
      return;
    }
    // Simulate OTP request
    console.log('Requesting OTP for:', phoneNumber);
    navigation.navigate('OtpVerification', { phoneNumber });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Masuk ke SuperApp</Text>
        <Text style={styles.subtitle}>
          Masukkan nomor telepon Anda untuk melanjutkan.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nomor Telepon</Text>
        <TextInput
          style={styles.input}
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          placeholder="08123456789"
          placeholderTextColor={Colors.mutedForeground}
          keyboardType="phone-pad"
        />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Masuk</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>ATAU</Text>
        <View style={styles.divider} />
      </View>

      <View style={styles.socialLoginContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Google size={24} color="#DB4437" />
          <Text style={styles.socialButtonText}>Masuk dengan Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Apple size={24} color="black" />
          <Text style={styles.socialButtonText}>Masuk dengan Apple</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.biometricContainer} onPress={() => Alert.alert('Informasi', 'Fitur ini akan segera tersedia.')}>
        <Fingerprint size={32} color={Colors.primary} />
        <Text style={styles.biometricText}>Masuk dengan Touch ID</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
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
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.mutedForeground,
        textAlign: 'center',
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
        height: 50,
        backgroundColor: Colors.card,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: Colors.foreground,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 16,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    dividerText: {
        marginHorizontal: 16,
        color: Colors.mutedForeground,
        fontSize: 14,
        fontWeight: '600',
    },
    socialLoginContainer: {
        marginBottom: 32,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 16,
    },
    socialButtonText: {
        marginLeft: 12,
        fontSize: 16,
        fontWeight: '600',
        color: Colors.foreground,
    },
    biometricContainer: {
        alignItems: 'center',
    },
    biometricText: {
        marginTop: 8,
        color: Colors.primary,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default LoginScreen;

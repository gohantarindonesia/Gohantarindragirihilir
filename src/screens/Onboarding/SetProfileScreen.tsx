
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { Camera } from 'lucide-react-native';

/**
 * Layar untuk mengatur profil pengguna untuk pertama kalinya setelah registrasi.
 */
const SetProfileScreen = ({ navigation }: any) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const isFormFilled = fullName.trim() !== '' && email.trim() !== '';

  const handleSaveProfile = () => {
    console.log('Profil disimpan:', { fullName, email, phoneNumber });
    navigation.navigate('SetPinSecurity');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Lengkapi Profil Anda</Text>
          <Text style={styles.subtitle}>
            Informasi ini akan membantu kami memberikan pengalaman yang lebih baik.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.avatarContainer}>
            <TouchableOpacity style={styles.avatar} onPress={() => {}}>
              <Camera size={40} color={Colors.mutedForeground} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {}}>
              <Text style={styles.selectPhotoButton}>Pilih Foto</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Nama Lengkap</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Masukkan nama lengkap Anda"
            placeholderTextColor={Colors.mutedForeground}
          />

          <Text style={styles.label}>Alamat Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="contoh@email.com"
            placeholderTextColor={Colors.mutedForeground}
            keyboardType="email-address"
          />

          <Text style={styles.label}>Nomor Ponsel (Opsional)</Text>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="08123456789"
            placeholderTextColor={Colors.mutedForeground}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.button, !isFormFilled && styles.buttonDisabled]}
            onPress={handleSaveProfile}
            disabled={!isFormFilled}
          >
            <Text style={styles.buttonText}>Simpan dan Lanjutkan</Text>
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
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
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
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.card,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectPhotoButton: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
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
  footer: {
    // Kontainer untuk tombol utama
  },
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

export default SetProfileScreen;

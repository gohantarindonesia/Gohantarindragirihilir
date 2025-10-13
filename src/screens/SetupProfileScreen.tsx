import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Button, Text, TextInput, Avatar } from 'react-native-paper';
import Watermark from '../components/Watermark';

const SetupProfileScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Di aplikasi nyata, Anda akan menangani pemilihan gambar di sini
  const handleSelectImage = () => {
    Alert.alert('Fitur Segera Hadir', 'Fungsi untuk memilih gambar profil akan diimplementasikan.');
  };

  const handleContinue = () => {
    if (!name) {
      Alert.alert('Error', 'Nama tidak boleh kosong.');
      return;
    }
    setIsLoading(true);
    console.log(`Profil disimpan dengan nama: ${name}`);
    // Navigasi ke langkah berikutnya: Face ID
    navigation.navigate('SetupFaceId');
    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>Atur Profil Anda</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Tambahkan nama dan foto profil Anda.
        </Text>
        
        <View style={styles.avatarContainer}>
          <Avatar.Icon size={120} icon="camera-account" />
          <Button icon="pencil" onPress={handleSelectImage} style={styles.editButton}>
            Pilih Foto
          </Button>
        </View>

        <TextInput 
          label="Nama Lengkap" 
          value={name} 
          onChangeText={setName} 
          style={styles.input} 
          mode="outlined"
        />
        
        <Button 
          mode="contained" 
          onPress={handleContinue} 
          loading={isLoading} 
          disabled={isLoading}
          style={styles.button}
        >
          Lanjutkan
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
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  editButton: {
    marginTop: 16,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
  },
});

export default SetupProfileScreen;

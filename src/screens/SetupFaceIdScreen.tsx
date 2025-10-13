import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Watermark from '../components/Watermark';

const SetupFaceIdScreen = ({ navigation }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const { colors } = useTheme();

  const handleEnable = () => {
    setIsLoading(true);
    console.log('Face ID diaktifkan (simulasi).');
    // Navigasi ke langkah berikutnya: PIN
    navigation.navigate('SetupPin');
    setIsLoading(false);
  };

  const handleSkip = () => {
    // Langsung navigasi ke langkah berikutnya: PIN
    navigation.navigate('SetupPin');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Icon name="face-recognition" size={120} color={colors.primary} />
        <Text variant="headlineMedium" style={styles.title}>Aktifkan Face ID?</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Gunakan Face ID untuk masuk lebih cepat dan aman. Anda dapat mengaturnya nanti di Pengaturan Akun.
        </Text>
        
        <Button 
          mode="contained" 
          onPress={handleEnable} 
          loading={isLoading} 
          disabled={isLoading}
          style={styles.button}
        >
          Aktifkan Sekarang
        </Button>
        <Button 
          onPress={handleSkip} 
          disabled={isLoading}
        >
          Lewati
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
    alignItems: 'center',
    padding: 24,
  },
  title: {
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
  },
  button: {
    marginTop: 8,
    width: '100%',
  },
});

export default SetupFaceIdScreen;

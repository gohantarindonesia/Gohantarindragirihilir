import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Watermark from '../components/Watermark'; // Path diperbaiki
import { Colors } from '../constants/theme';

const emergencyServices = [
  { id: '1', name: 'Polisi', number: '110', icon: 'shield-checkmark-outline', color: '#0056b3' },
  { id: '2', name: 'Rumah Sakit', number: '118', icon: 'medical-outline', color: '#dc3545' },
  { id: '3', name: 'Pemadam Kebakaran', number: '113', icon: 'flame-outline', color: '#fd7e14' },
  { id: '4', name: 'Bantuan di Jalan', number: '112', icon: 'car-outline', color: '#28a745' },
];

const GoHelpScreen = () => {
  const handleCall = (service: typeof emergencyServices[0]) => {
    Alert.alert(
      `Hubungi ${service.name}?`,
      `Anda akan melakukan panggilan ke ${service.number}`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hubungi',
          onPress: () => Linking.openURL(`tel:${service.number}`).catch(() => {
            Alert.alert('Gagal', 'Tidak dapat melakukan panggilan saat ini.');
          }),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Bantuan Darurat</Text>
      <Text style={styles.subHeaderText}>Sentuh untuk menghubungi layanan darurat</Text>

      <View style={styles.gridContainer}>
        {emergencyServices.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={[styles.serviceButton, { backgroundColor: service.color }]}
            onPress={() => handleCall(service)}
          >
            <Ionicons name={service.icon as keyof typeof Ionicons.glyphMap} size={48} color="#fff" />
            <Text style={styles.serviceName}>{service.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Watermark />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16, justifyContent: 'center' },
  headerText: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: Colors.foreground },
  subHeaderText: { fontSize: 16, color: Colors.mutedForeground, textAlign: 'center', marginBottom: 32 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  serviceButton: {
    width: '48%',
    aspectRatio: 1, // Menggunakan aspect ratio untuk menjaga bentuk
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  serviceName: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginTop: 12 },
});

export default GoHelpScreen;

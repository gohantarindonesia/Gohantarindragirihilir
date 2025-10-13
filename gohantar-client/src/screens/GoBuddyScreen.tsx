
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { useNavigation } from '@react-navigation/native'; // Impor navigasi
import axios from 'axios'; // Impor axios
import socketService from '../services/socketService';

const { width, height } = Dimensions.get('window');

const GoBuddyScreen = () => {
  const [isSearching, setIsSearching] = useState(false);
  const [foundBuddy, setFoundBuddy] = useState<any | null>(null);
  const navigation = useNavigation<any>(); // Inisialisasi navigasi
  
  const initialRegion: Region = {
    latitude: -6.2088,
    longitude: 106.8456,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const handleSearch = () => {
    setIsSearching(true);
    setFoundBuddy(null);
    console.log('Mencari GoBuddy...');

    socketService.emit('findBuddy', { location: initialRegion });

    socketService.on('buddyFound', (buddyData) => {
      console.log('GoBuddy ditemukan!', buddyData);
      setFoundBuddy(buddyData);
      setIsSearching(false);
    });
    
    setTimeout(() => {
        if (isSearching && !foundBuddy) {
            console.log('Tidak ada GoBuddy ditemukan.');
            setIsSearching(false);
        }
    }, 20000);
  };

  // Fungsi untuk menangani pemesanan
  const handleBooking = async () => {
    if (!foundBuddy) return;

    try {
      // Panggil API untuk membuat pesanan baru
      // Sesuaikan URL jika berbeda
      const response = await axios.post('http://localhost:3000/api/orders', {
          buddyId: foundBuddy.id,
          origin: { lat: initialRegion.latitude, lon: initialRegion.longitude },
          destination: { lat: foundBuddy.latitude, lon: foundBuddy.longitude }, // Gunakan lokasi buddy sebagai tujuan
      });

      const newOrder = response.data;
      console.log('Pesanan berhasil dibuat:', newOrder);

      // Navigasi ke layar OrderTracking dengan membawa data pesanan
      navigation.navigate('OrderTracking', { order: newOrder });

    } catch (error) {
      console.error('Gagal membuat pesanan:', error);
      // Tampilkan alert atau pesan error kepada pengguna
    }
  };

  const renderContent = () => {
    if (isSearching) {
        return <Text style={styles.statusText}>Mencari GoBuddy terdekat...</Text>;
    }

    if (foundBuddy) {
        return (
            <View style={styles.buddyInfoContainer}>
                <Text style={styles.statusText}>GoBuddy Ditemukan!</Text>
                <Text style={styles.buddyName}>{foundBuddy.name}</Text>
                <Text style={styles.buddyDetails}>Jarak: {foundBuddy.distance}</Text>
                <TouchableOpacity style={styles.confirmButton} onPress={handleBooking}>
                    <Text style={styles.buttonText}>Pesan Sekarang</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.buttonText}>Cari GoBuddy</Text>
        </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={initialRegion}>
          <Marker coordinate={{ latitude: -6.2088, longitude: 106.8456 }} title="Lokasi Anda" />
          {foundBuddy && (
              <Marker 
                coordinate={{ latitude: foundBuddy.latitude, longitude: foundBuddy.longitude }} 
                title={foundBuddy.name}
                pinColor="blue"
              />
          )}
      </MapView>
      <View style={styles.bottomContainer}>
          {renderContent()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  map: {
    width: width,
    height: height * 0.6,
  },
  bottomContainer: {
    flex: 1,
    width: '100%',
    padding: 20,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  confirmButton: {
    backgroundColor: '#4CD964',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 15,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
      fontSize: 18,
      marginBottom: 10,
      textAlign: 'center',
  },
  buddyInfoContainer: {
      alignItems: 'center',
  },
  buddyName: {
      fontSize: 22,
      fontWeight: 'bold',
  },
  buddyDetails: {
      fontSize: 16,
      color: '#555',
  },
});

export default GoBuddyScreen;

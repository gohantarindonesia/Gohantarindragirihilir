
import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, LatLng } from 'react-native-maps';
import socketService from '../services/socketService'; // Import service kita

// Asumsikan kita mendapatkan detail pesanan (termasuk origin dan destination) dari route params
// atau dari state management library seperti Redux/Zustand.
const MOCK_ORDER_DETAILS = {
  id: 'order-123',
  origin: { latitude: -6.2088, longitude: 106.8456 },      // Jakarta
  destination: { latitude: -6.9175, longitude: 107.6191 }, // Bandung
  pickupLocation: 'Istana Merdeka',
  dropoffLocation: 'Gedung Sate',
};

// Props untuk screen, biasanya dari React Navigation
type OrderTrackingScreenProps = {
  route: {
    params: {
      orderId: string;
    };
  };
};

const OrderTrackingScreen: React.FC<OrderTrackingScreenProps> = ({ route }) => {
  // Ambil orderId dari parameter navigasi
  const { orderId } = route.params;

  // State untuk menyimpan koordinat driver. Default ke titik origin.
  const [driverCoords, setDriverCoords] = useState<LatLng>(MOCK_ORDER_DETAILS.origin);
  
  // Ref untuk Marker dan Map
  const markerRef = useRef<Marker>(null);
  const mapRef = useRef<MapView>(null);

  // Efek untuk menangani logika Socket.IO
  useEffect(() => {
    // 1. Hubungkan ke server
    console.log('Connecting to Socket.IO server...');
    socketService.connect();

    // 2. Bergabung ke room pesanan yang spesifik
    console.log(`Joining room for order: ${orderId}`);
    socketService.joinOrderRoom(orderId);

    // 3. Daftarkan listener untuk menerima update lokasi
    const handleLocationUpdate = (newLocation: { lat: number, lng: number }) => {
      const newCoords = { latitude: newLocation.lat, longitude: newLocation.lng };
      console.log('Driver location updated:', newCoords);
      
      // Update state, yang akan memicu re-render
      setDriverCoords(newCoords);

      // Animasikan marker ke posisi baru
      markerRef.current?.animateMarkerToCoordinate(newCoords, 1500);
    };

    socketService.onLocationUpdate(handleLocationUpdate);

    // 4. Fungsi cleanup yang akan dijalankan saat komponen di-unmount
    return () => {
      console.log('Cleaning up socket connection...');
      socketService.leaveOrderRoom(orderId);
      socketService.offLocationUpdate(); // Hapus listener spesifik ini
      socketService.disconnect();
    };
  }, [orderId]); // Efek ini hanya berjalan sekali saat orderId berubah

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          ...MOCK_ORDER_DETAILS.origin,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {/* Marker untuk Titik Jemput (Origin) */}
        <Marker 
          coordinate={MOCK_ORDER_DETAILS.origin}
          title="Titik Jemput"
          description={MOCK_ORDER_DETAILS.pickupLocation}
          pinColor="green"
        />
        
        {/* Marker untuk Titik Antar (Destination) */}
        <Marker
          coordinate={MOCK_ORDER_DETAILS.destination}
          title="Tujuan"
          description={MOCK_ORDER_DETAILS.dropoffLocation}
          pinColor="red"
        />

        {/* Marker untuk Driver (yang akan bergerak) */}
        {driverCoords && (
          <Marker.Animated
            ref={markerRef}
            coordinate={driverCoords}
            title="Driver"
            pinColor="blue"
            // Anda bisa menggunakan gambar custom di sini
            // image={require('../assets/car_icon.png')}
          />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default OrderTrackingScreen;

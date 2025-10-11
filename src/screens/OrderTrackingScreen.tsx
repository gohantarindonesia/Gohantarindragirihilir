import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import MapView, { Marker, LatLng } from 'react-native-maps';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import DriverInfo from '../../components/order/DriverInfo';
import StatusSteps from '../../components/order/StatusSteps';
import BottomBar from '../../components/order/BottomBar';
import { useFoodNavigation, FoodStackParamList } from '../../navigation/FoodStack'; 
import { Colors } from '../../constants/theme'; 

const userLocation: LatLng = { latitude: -6.2088, longitude: 106.8456 };
const initialDriverLocation: LatLng = { latitude: -6.1800, longitude: 106.8550 };

type OrderTrackingScreenRouteProp = RouteProp<FoodStackParamList, 'OrderTracking'>;

const OrderTrackingScreen = () => {
  const navigation = useFoodNavigation();
  const route = useRoute<OrderTrackingScreenRouteProp>();
  const { orderId } = route.params;

  const [driverLocation, setDriverLocation] = useState(initialDriverLocation);
  const [currentStatus, setCurrentStatus] = useState<'Diterima' | 'Disiapkan' | 'Diantar' | 'Selesai'>('Diantar');
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setDriverLocation(prev => ({ latitude: prev.latitude + 0.0005, longitude: prev.longitude - 0.0005 }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    mapRef.current?.fitToCoordinates([userLocation, driverLocation], {
      edgePadding: { top: 50, right: 50, bottom: 350, left: 50 },
      animated: true,
    });
  }, [driverLocation]);

  const handleChatPress = () => {
    navigation.navigate('Chat', { orderId });
  };

  return (
    <View style={styles.container}>
      <MapView ref={mapRef} style={styles.map} initialRegion={{ ...userLocation, latitudeDelta: 0.0922, longitudeDelta: 0.0421 }}>
        <Marker coordinate={userLocation} title="Lokasi Anda" pinColor="blue" />
        <Marker coordinate={driverLocation} title="Driver" />
      </MapView>

      <View style={styles.statusCard}>
        <StatusSteps currentStatus={currentStatus} />
        <View style={styles.driverSection}>
          <DriverInfo name="Budi Santoso" plateNumber="B 1234 XYZ" imageUrl="https://i.pravatar.cc/100?u=driver1" />
          <TouchableOpacity style={styles.chatButton} onPress={handleChatPress}>
            <Ionicons name="chatbubbles-outline" size={24} color={Colors.primary} />
            <Text style={styles.chatButtonText}>Chat</Text>
          </TouchableOpacity>
        </View>
      </View>

      <BottomBar orderSummary="2 item ・ Rp 52.000" onCancel={() => console.log('Pesanan dibatalkan')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  map: { flex: 1 },
  statusCard: {
    position: 'absolute',
    bottom: 100,
    left: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  driverSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  chatButton: {
    flexDirection: 'column',
    alignItems: 'center',
    padding: 8,
  },
  chatButtonText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
});

export default OrderTrackingScreen;

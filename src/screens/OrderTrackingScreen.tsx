import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Easing, Image } from 'react-native';
import MapView, { Marker, Polyline, LatLng, AnimatedRegion } from 'react-native-maps';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import polyline from '@mapbox/polyline';

import DriverInfo from '../../components/order/DriverInfo';
import StatusSteps from '../../components/order/StatusSteps';
import BottomBar from '../../components/order/BottomBar';
import { useFoodNavigation, FoodStackParamList } from '../../navigation/FoodStack';
import { Colors } from '../../constants/theme';

const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';

const userLocation: LatLng = { latitude: -6.2088, longitude: 106.8456 };
const initialDriverLocation: LatLng = { latitude: -6.1800, longitude: 106.8550 };

type OrderTrackingScreenRouteProp = RouteProp<FoodStackParamList, 'OrderTracking'>;

const OrderTrackingScreen = () => {
  const navigation = useFoodNavigation();
  const route = useRoute<OrderTrackingScreenRouteProp>();
  const { orderId } = route.params;

  const [driverCoords, setDriverCoords] = useState(initialDriverLocation);
  const [routeCoordinates, setRouteCoordinates] = useState<LatLng[]>([]);
  const [currentStatus, setCurrentStatus] = useState<'Diterima' | 'Disiapkan' | 'Diantar' | 'Selesai'>('Diantar');
  const mapRef = useRef<MapView>(null);

  const driverAnimatedMarker = useRef(
    new AnimatedRegion({
      ...initialDriverLocation,
      latitudeDelta: 0,
      longitudeDelta: 0,
    })
  ).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setDriverCoords(prevCoords => ({
        latitude: prevCoords.latitude + 0.0005,
        longitude: prevCoords.longitude - 0.0005,
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    driverAnimatedMarker.timing({
      ...driverCoords,
      duration: 2800,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }, [driverCoords, driverAnimatedMarker]);
  
  useEffect(() => {
    const getDirections = async (start: LatLng, end: LatLng) => {
      if (GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
        console.warn("Harap ganti 'YOUR_GOOGLE_MAPS_API_KEY' dengan kunci API Google Maps Anda.");
        return;
      }
      try {
        const response = await fetch(
          `https://maps.googleapis.com/maps/api/directions/json?origin=${start.latitude},${start.longitude}&destination=${end.latitude},${end.longitude}&key=${GOOGLE_MAPS_API_KEY}`
        );
        const json = await response.json();
        if (json.routes.length > 0) {
          const points = polyline.decode(json.routes[0].overview_polyline.points);
          const coords = points.map(point => ({ latitude: point[0], longitude: point[1] }));
          setRouteCoordinates(coords);
        }
      } catch (error) {
        console.error("Gagal mengambil data rute:", error);
      }
    };

    getDirections(driverCoords, userLocation);
  }, [driverCoords]);

  useEffect(() => {
    if (routeCoordinates.length > 1) {
      mapRef.current?.fitToCoordinates(routeCoordinates, {
        edgePadding: { top: 50, right: 50, bottom: 350, left: 50 },
        animated: true,
      });
    }
  }, [routeCoordinates]);

  const handleChatPress = () => {
    navigation.navigate('Chat', { orderId });
  };

  return (
    <View style={styles.container}>
      <MapView ref={mapRef} style={styles.map} initialRegion={{ ...userLocation, latitudeDelta: 0.0922, longitudeDelta: 0.0421 }}>
        {routeCoordinates.length > 0 && (
          <>
            <Polyline coordinates={routeCoordinates} strokeColor={Colors.primary} strokeWidth={4} />
            <Marker coordinate={userLocation} title="Lokasi Anda" pinColor="blue" />
            <Marker.Animated 
              coordinate={driverAnimatedMarker} 
              title="Driver"
            >
              <Image
                source={require('../../assets/images/icon.png')} // Menggunakan gambar dari aset
                style={styles.markerIcon}
              />
            </Marker.Animated>
          </>
        )}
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
  markerIcon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
});

export default OrderTrackingScreen;


import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, SafeAreaView, Text } from 'react-native';
import MapView, { Marker, LatLng, Polyline } from 'react-native-maps';
import { Card, Avatar, Title, Paragraph, Chip } from 'react-native-paper';
import socketService from '../services/socketService';
import { theme } from '../core/theme'; // Import tema

// Props untuk screen dari React Navigation
type OrderTrackingScreenProps = {
  route: {
    params: {
      order: any; // Data pesanan dari layar sebelumnya
    };
  };
};

const OrderTrackingScreen: React.FC<OrderTrackingScreenProps> = ({ route }) => {
  const { order } = route.params;

  // Titik awal dan akhir dari data pesanan
  const origin: LatLng = { latitude: order.origin.lat, longitude: order.origin.lon };
  const destination: LatLng = { latitude: order.destination.lat, longitude: order.destination.lon };

  // State untuk menyimpan posisi driver
  const [driverCoords, setDriverCoords] = useState<LatLng>(origin);
  const [orderStatus, setOrderStatus] = useState('Menuju Lokasi Jemput');

  const markerRef = useRef<any>(null);
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    // Fokuskan peta agar menampilkan origin dan destination
    mapRef.current?.fitToCoordinates([origin, destination], {
      edgePadding: { top: 50, right: 50, bottom: 200, left: 50 },
      animated: true,
    });

    // Logika Socket.IO
    socketService.connect();
    socketService.joinOrderRoom(order.id);

    const handleLocationUpdate = (newLocation: { lat: number, lng: number }) => {
      const newCoords = { latitude: newLocation.lat, longitude: newLocation.lng };
      setDriverCoords(newCoords);
      // Animasikan marker untuk pergerakan mulus
      markerRef.current?.animateMarkerToCoordinate(newCoords, 1500);
    };

    socketService.onLocationUpdate(handleLocationUpdate);

    // Cleanup saat komponen unmount
    return () => {
      socketService.leaveOrderRoom(order.id);
      socketService.offLocationUpdate();
      socketService.disconnect();
    };
  }, [order.id, origin, destination]);

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          ...origin,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {/* Rute dari origin ke destination */}
        <Polyline
          coordinates={[origin, destination]}
          strokeColor={theme.colors.primary} 
          strokeWidth={4}
        />
        
        <Marker coordinate={origin} title="Titik Jemput" pinColor={theme.colors.secondary} />
        <Marker coordinate={destination} title="Tujuan" pinColor="red" />

        {/* Marker Driver yang bergerak */}
        {driverCoords && (
          <Marker.Animated
            ref={markerRef}
            coordinate={driverCoords}
            title="Driver"
          >
             {/* Menggunakan Avatar sebagai ikon driver */}
            <Avatar.Icon size={40} icon="car" style={{ backgroundColor: theme.colors.primary }} />
          </Marker.Animated>
        )}
      </MapView>

      {/* Panel Informasi di Bawah */}
      <Card style={styles.infoCard}>
        <Card.Content>
          <View style={styles.headerContainer}>
            <Avatar.Icon size={50} icon="account" />
            <View style={styles.headerText}>
              {/* Menggunakan nama buddy dari data order */}
              <Title>{order.buddy?.name || 'Driver GoHantar'}</Title>
              <Paragraph>No. Polisi: B 1234 XYZ</Paragraph>
            </View>
            <Chip icon="information" selectedColor={theme.colors.primary}>{orderStatus}</Chip>
          </View>
        </Card.Content>
      </Card>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  infoCard: {
    position: 'absolute',
    bottom: 20,
    left: 10,
    right: 10,
    borderRadius: 15,
    elevation: 8,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
    marginLeft: 10,
  },
});

export default OrderTrackingScreen;

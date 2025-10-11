// src/screens/SelectLocationScreen.tsx
import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
import { setLocation } from '../store/locationSlice';
import Button from '../components/ui/Button';

const { width, height } = Dimensions.get('window');

const SelectLocationScreen = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [region, setRegion] = useState<Region>({
    latitude: -6.2088, // Default Jakarta
    longitude: 106.8456,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [selectedAddress, setSelectedAddress] = useState('');

  const handleConfirmLocation = () => {
    if (!selectedAddress) {
      alert('Silakan pilih lokasi terlebih dahulu.');
      return;
    }
    dispatch(setLocation({ address: selectedAddress, coordinate: region }));
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={(newRegion) => setRegion(newRegion)}
      >
        <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} />
      </MapView>
      <View style={styles.searchContainer}>
        <GooglePlacesAutocomplete
          placeholder="Cari alamat"
          onPress={(data, details = null) => {
            const point = details?.geometry?.location;
            if (point) {
              setRegion({
                ...region,
                latitude: point.lat,
                longitude: point.lng,
              });
              setSelectedAddress(data.description);
            }
          }}
          query={{ key: 'YOUR_GOOGLE_PLACES_API_KEY', language: 'id' }}
          styles={{ textInput: styles.textInput }}
          fetchDetails={true}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Konfirmasi Lokasi" onPress={handleConfirmLocation} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  searchContainer: { position: 'absolute', top: 50, left: 10, right: 10, zIndex: 1 },
  textInput: { height: 48, borderRadius: 8, backgroundColor: '#fff' },
  buttonContainer: { position: 'absolute', bottom: 30, left: 20, right: 20 },
});

export default SelectLocationScreen;
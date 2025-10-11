import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import MenuList from '../../components/menu/MenuList';
import FloatingCartButton from '../../components/cart/FloatingCartButton';
import { MenuItem } from '../../components/menu/MenuItemCard';

// Dummy Data - Ganti dengan data dari API Anda
const dummyRestaurant = {
  name: 'Sate Ayam Madura & Nasi Goreng',
  rating: 4.5,
  imageUrl: 'https://via.placeholder.com/400x200/FFC107/000000?Text=Sate+Restaurant',
};

const dummyMenu: { [key: string]: MenuItem[] } = {
  Makanan: [
    { id: 'm1', name: 'Sate Ayam', price: 25000, description: '10 tusuk sate ayam dengan bumbu kacang', imageUrl: 'https://via.placeholder.com/80/FFC107/000000?Text=Sate' },
    { id: 'm2', name: 'Nasi Goreng', price: 22000, description: 'Nasi goreng spesial dengan telur dan ayam', imageUrl: 'https://via.placeholder.com/80/4CAF50/FFFFFF?Text=Nasi+Goreng' },
  ],
  Minuman: [
    { id: 'd1', name: 'Es Teh Manis', price: 5000, description: 'Teh manis dingin menyegarkan', imageUrl: 'https://via.placeholder.com/80/2196F3/FFFFFF?Text=Es+Teh' },
    { id: 'd2', name: 'Es Jeruk', price: 7000, description: 'Jeruk peras asli', imageUrl: 'https://via.placeholder.com/80/FF9800/FFFFFF?Text=Es+Jeruk' },
  ],
  Cemilan: [
      { id: 'c1', name: 'Kerupuk', price: 2000, description: 'Kerupuk udang renyah', imageUrl: 'https://via.placeholder.com/80/9E9E9E/FFFFFF?Text=Kerupuk' },
  ],
};

const Tab = createMaterialTopTabNavigator();

const RestaurantHeader = () => (
  <View style={styles.headerContainer}>
    <Image source={{ uri: dummyRestaurant.imageUrl }} style={styles.headerImage} />
    <View style={styles.headerOverlay} />
    <Text style={styles.restaurantName}>{dummyRestaurant.name}</Text>
    <Text style={styles.restaurantRating}>⭐ {dummyRestaurant.rating.toFixed(1)}</Text>
  </View>
);

const RestaurantMenuScreen = () => {
  return (
    <View style={styles.container}>
      <RestaurantHeader />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#4A90E2',
          tabBarInactiveTintColor: '#888',
          tabBarIndicatorStyle: { backgroundColor: '#4A90E2' },
          tabBarScrollEnabled: true,
          tabBarItemStyle: { width: 'auto' }, // Agar tab bisa di-scroll jika banyak
        }}
      >
        {Object.keys(dummyMenu).map(category => (
          <Tab.Screen key={category} name={category}>
            {() => <MenuList items={dummyMenu[category]} />}
          </Tab.Screen>
        ))}
      </Tab.Navigator>
      <FloatingCartButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: 200,
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  restaurantName: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  restaurantRating: {
    position: 'absolute',
    bottom: 8,
    left: 16,
    color: '#fff',
    fontSize: 16,
  },
});

export default RestaurantMenuScreen;
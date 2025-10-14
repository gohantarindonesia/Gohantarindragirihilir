
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Text, ActivityIndicator } from 'react-native';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { db } from '../config/firebase';

import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import SpecialOffers from '../components/SpecialOffers';
import ServiceCategories from '../components/ServiceCategories';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { useTheme } from '../constants/theme';
import { useFoodNavigation } from '../navigation/FoodStack';
import { Restaurant } from '../types';

const HomeScreen = () => {
  const { Colors, Typography } = useTheme();
  const navigation = useFoodNavigation();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const q = query(collection(db, 'restaurants'), limit(3)); // Ambil 3 restoran pertama
        const querySnapshot = await getDocs(q);
        const restaurantList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Restaurant));
        setRestaurants(restaurantList);
      } catch (error) {
        console.error("Error fetching restaurants: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: Colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <Header />
      <SearchBar />
      <View style={styles.padding}>
        <Text style={[Typography.h1, { color: Colors.foreground }]}>
          Selamat Datang!
        </Text>
        <Text style={[Typography.body, { color: Colors.mutedForeground }]}>
          Solusi lengkap untuk kebutuhan harian Anda.
        </Text>
      </View>
      <ServiceCategories />
      <SpecialOffers />
      <View style={styles.section}>
        <Text style={[Typography.h2, { color: Colors.foreground }]}>
          Restoran Pilihan
        </Text>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 20 }}/>
        ) : (
          restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onPress={() => navigation.navigate('RestaurantMenu', { restaurantId: restaurant.id })}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  padding: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  section: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 16,
  },
});

export default HomeScreen;

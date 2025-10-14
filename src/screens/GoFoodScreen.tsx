
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import { collection, onSnapshot, QuerySnapshot, DocumentData } from "firebase/firestore";
import { db } from '../config/firebase';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { useTheme } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';

interface Restaurant {
  id: string;
  name: string;
  image_url: string;
  category: string;
  rating: number;
}

const GoFoodScreen = () => {
  const { Colors } = useTheme();
  const navigation = useNavigation();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "restaurants"), (snapshot: QuerySnapshot<DocumentData>) => {
      const restaurantList: Restaurant[] = snapshot.docs.map(doc => ({
        id: doc.id,
        name: doc.data().name,
        image_url: doc.data().image_url,
        category: doc.data().category,
        rating: doc.data().rating,
      }));
      setRestaurants(restaurantList);
    });

    return () => unsubscribe();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
      <Header />
      <SearchBar placeholder="Cari makanan atau restoran..." />
      <FlatList
        data={restaurants}
        renderItem={({ item }) => (
            // @ts-ignore
            <RestaurantCard
                id={item.id}
                name={item.name}
                imageUrl={item.image_url}
                category={item.category}
                rating={item.rating}
                distance="0.5km" // hardcoded
                onPress={() => navigation.navigate('RestaurantMenu', { restaurantId: item.id })}
            />
        )}
        keyExtractor={item => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={() => (
            <Text style={[styles.sectionTitle, {color: Colors.foreground}]}>Semua Restoran</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
      paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
});

export default GoFoodScreen;

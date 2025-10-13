// src/screens/CategoryListScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { fetchRestaurants } from '../store/restaurantSlice';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { RouteProp } from '@react-navigation/native';

type ParamList = {
  CategoryList: {
    category: { id: string; name: string };
  };
};

const CategoryListScreen = ({ route }: { route: RouteProp<ParamList, 'CategoryList'> }) => {
  const { category } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const { restaurants, loading } = useSelector((state: RootState) => state.restaurant);

  useEffect(() => {
    dispatch(fetchRestaurants(category.id));
  }, [dispatch, category.id]);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{category.name}</Text>
      <FlatList
        data={restaurants}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', padding: 16 },
  list: { paddingHorizontal: 16 },
});

export default CategoryListScreen;

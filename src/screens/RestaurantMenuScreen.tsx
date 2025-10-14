
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db } from '../config/firebase';

import MenuList from '../components/menu/MenuList';
import FloatingCartButton from '../components/cart/FloatingCartButton';
import { MenuItem } from '../components/menu/MenuItemCard';
import { useTheme } from '../constants/theme';

const Tab = createMaterialTopTabNavigator();

interface Restaurant {
  name: string;
  rating: number;
  image_url: string;
}

interface RouteParams {
  restaurantId: string;
}

const RestaurantHeader = ({ restaurant }: { restaurant: Restaurant | null }) => {
  const { Colors } = useTheme();
  if (!restaurant) return null;

  return (
    <View style={styles.headerContainer}>
      <Image source={{ uri: restaurant.image_url }} style={styles.headerImage} />
      <View style={styles.headerOverlay} />
      <Text style={styles.restaurantName}>{restaurant.name}</Text>
      <Text style={styles.restaurantRating}>⭐ {restaurant.rating.toFixed(1)}</Text>
    </View>
  );
};

const RestaurantMenuScreen = ({ route }: { route: { params: RouteParams }}) => {
  const { restaurantId } = route.params;
  const { Colors } = useTheme();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<{ [key: string]: MenuItem[] }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        // Fetch restaurant details
        const restaurantDoc = await getDoc(doc(db, "restaurants", restaurantId));
        if (restaurantDoc.exists()) {
          setRestaurant(restaurantDoc.data() as Restaurant);
        }

        // Fetch menu items and group by category
        const menuSnapshot = await getDocs(collection(db, `restaurants/${restaurantId}/menus`));
        const menuData: { [key: string]: MenuItem[] } = {};
        menuSnapshot.forEach((doc) => {
          const item = { id: doc.id, ...doc.data() } as MenuItem;
          if (!menuData[item.category]) {
            menuData[item.category] = [];
          }
          menuData[item.category].push(item);
        });
        setMenu(menuData);
      } catch (error) {
        console.error("Error fetching restaurant data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantData();
  }, [restaurantId]);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
      <RestaurantHeader restaurant={restaurant} />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.mutedForeground,
          tabBarIndicatorStyle: { backgroundColor: Colors.primary },
          tabBarScrollEnabled: true,
          tabBarItemStyle: { width: 'auto' },
          tabBarStyle: { backgroundColor: Colors.card },
        }}
      >
        {Object.keys(menu).map(category => (
          <Tab.Screen key={category} name={category}>
            {() => <MenuList items={menu[category]} />}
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
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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

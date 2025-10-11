import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Colors } from '../constants/theme';
import HomeScreen from '../screens/HomeScreen';
import RestaurantMenuScreen from '../screens/RestaurantMenuScreen';
import CartScreen from '../screens/CartScreen';
import OrderTrackingScreen from '../screens/OrderTrackingScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ChatScreen from '../screens/ChatScreen'; // 1. Impor ChatScreen

export type FoodStackParamList = {
  Home: undefined;
  RestaurantMenu: { restaurantId: string };
  Cart: undefined;
  OrderTracking: { orderId: string };
  Notifications: undefined;
  Chat: { orderId: string }; // 2. Tambahkan rute Chat
};

const Stack = createNativeStackNavigator<FoodStackParamList>();

// Hook untuk mendapatkan tipe navigasi yang benar
type FoodNavigationProp = NativeStackNavigationProp<FoodStackParamList>;
export const useFoodNavigation = () => useNavigation<FoodNavigationProp>();

// Komponen Ikon Notifikasi untuk Header
const NotificationIcon = () => {
  const navigation = useFoodNavigation();
  return (
    <TouchableOpacity 
      onPress={() => navigation.navigate('Notifications')} 
      style={{ marginRight: 10 }}
    >
      <Ionicons name="notifications-outline" size={24} color={Colors.foreground} />
    </TouchableOpacity>
  );
};

const FoodStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          title: 'GoFood',
          headerRight: () => <NotificationIcon />,
        }}
      />
      <Stack.Screen name="RestaurantMenu" component={RestaurantMenuScreen} />
      <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Keranjang' }}/>
      <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} options={{ title: 'Lacak Pesanan' }}/>
      <Stack.Screen 
        name="Notifications" 
        component={NotificationsScreen} 
        options={{ title: 'Notifikasi' }} 
      />
       {/* 3. Tambahkan Layar Chat ke Stack */}
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen} 
        options={{ title: 'Chat dengan Driver' }} 
      />
    </Stack.Navigator>
  );
};

export default FoodStack;

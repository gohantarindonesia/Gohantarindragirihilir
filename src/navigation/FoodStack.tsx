
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import { Bell } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../constants/theme';
import HomeScreen from '../screens/HomeScreen';
import GoFoodScreen from '../screens/GoFoodScreen'; // Import GoFoodScreen
import RestaurantMenuScreen from '../screens/RestaurantMenuScreen';
import CartScreen from '../screens/CartScreen';
import OrderTrackingScreen from '../screens/OrderTrackingScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ChatScreen from '../screens/ChatScreen';

export type FoodStackParamList = {
  Home: undefined;
  GoFood: undefined; // Add GoFood screen
  RestaurantMenu: { restaurantId: string };
  Cart: undefined;
  OrderTracking: { orderId: string };
  Notifications: undefined;
  Chat: { orderId: string };
};

const Stack = createNativeStackNavigator<FoodStackParamList>();

type FoodNavigationProp = NativeStackNavigationProp<FoodStackParamList>;
export const useFoodNavigation = () => useNavigation<FoodNavigationProp>();

const NotificationIcon = () => {
  const navigation = useFoodNavigation();
  const { Colors } = useTheme();
  return (
    <TouchableOpacity 
      onPress={() => navigation.navigate('Notifications')} 
      style={{ marginRight: 15 }}
    >
      <Bell size={24} color={Colors.foreground} />
    </TouchableOpacity>
  );
};

const FoodStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          headerShown: false, // Hide header for the main home screen
        }}
      />
      <Stack.Screen 
        name="GoFood" 
        component={GoFoodScreen} 
        options={{
          title: 'GoFood',
          headerRight: () => <NotificationIcon />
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
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen} 
        options={{ title: 'Chat dengan Driver' }} 
      />
    </Stack.Navigator>
  );
};

export default FoodStack;

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import { RootState } from '../store/store';
import { Colors } from '../constants/theme';
import { useNotifications } from '../hooks/useNotifications';

// Navigators
import AuthStack from './AuthStack';
import FoodStack from './FoodStack';

// Screens
import GoMartScreen from '../screens/GoMartScreen';
import GoPointsScreen from '../screens/GoPointsScreen';
import GoHelpScreen from '../screens/GoHelpScreen';
import GoNewsScreen from '../screens/GoNewsScreen';
import GoPayLaterScreen from '../screens/GoPayLaterScreen';
import GoBuddyScreen from '../screens/GoBuddyScreen'; // <-- 1. Impor GoBuddyScreen
import RideHomeScreen from '../screens/ride/RideHomeScreen';
import OrdersScreen from '../screens/OrdersScreen';

const Root = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.mutedForeground,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'FoodTab') iconName = focused ? 'fast-food' : 'fast-food-outline';
          else if (route.name === 'RideTab') iconName = focused ? 'car' : 'car-outline';
          else if (route.name === 'GoMartTab') iconName = focused ? 'storefront' : 'storefront-outline';
          else if (route.name === 'OrdersTab') iconName = focused ? 'receipt' : 'receipt-outline';
          else if (route.name === 'GoBuddyTab') iconName = focused ? 'people' : 'people-outline'; // <-- 2. Ikon untuk GoBuddy
          else if (route.name === 'GoNewsTab') iconName = focused ? 'newspaper' : 'newspaper-outline';
          else if (route.name === 'GoPayLaterTab') iconName = focused ? 'card' : 'card-outline';
          else if (route.name === 'GoPointsTab') iconName = focused ? 'diamond' : 'diamond-outline';
          else if (route.name === 'GoHelpTab') iconName = focused ? 'help-buoy' : 'help-buoy-outline';
          else iconName = 'alert-circle';
          
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* Urutan tab yang lebih logis */}
      <Tab.Screen name="FoodTab" component={FoodStack} options={{ title: 'Food' }} />
      <Tab.Screen name="RideTab" component={RideHomeScreen} options={{ title: 'Ride' }} />
      <Tab.Screen name="GoMartTab" component={GoMartScreen} options={{ title: 'GoMart' }} />
      <Tab.Screen name="OrdersTab" component={OrdersScreen} options={{ title: 'Pesanan' }} />
      <Tab.Screen name="GoBuddyTab" component={GoBuddyScreen} options={{ title: 'Komunitas' }} /> {/* <-- 3. Tambahkan Tab Screen */}
      <Tab.Screen name="GoNewsTab" component={GoNewsScreen} options={{ title: 'Berita' }} />
      <Tab.Screen name="GoPayLaterTab" component={GoPayLaterScreen} options={{ title: 'PayLater' }} />
      <Tab.Screen name="GoPointsTab" component={GoPointsScreen} options={{ title: 'Poin' }} />
      <Tab.Screen name="GoHelpTab" component={GoHelpScreen} options={{ title: 'Bantuan' }} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  if (isAuthenticated) {
    useNotifications();
  }

  return (
    <NavigationContainer>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Root.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Root.Screen name="Auth" component={AuthStack} />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

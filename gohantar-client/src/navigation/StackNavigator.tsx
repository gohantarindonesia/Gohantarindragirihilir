
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginEmptyScreen from '../screens/auth/LoginEmptyScreen';
import LoginTypingScreen from '../screens/auth/LoginTypingScreen';
import LoginFilledScreen from '../screens/auth/LoginFilledScreen';
import SignUpEmptyScreen from '../screens/auth/SignUpEmptyScreen';
import SignUpTyping1Screen from '../screens/auth/SignUpTyping1Screen';
import SignUpTyping2Screen from '../screens/auth/SignUpTyping2Screen';
import SignUpTyping3Screen from '../screens/auth/SignUpTyping3Screen';
import SignUpTypingScreen from '../screens/auth/SignUpTypingScreen';
import SignUpFilledScreen from '../screens/auth/SignUpFilledScreen';
import OtpEmptyScreen from '../screens/otp/OtpEmptyScreen';
import OtpTypingScreen from '../screens/otp/OtpTypingScreen';
import OtpFilledScreen from '../screens/otp/OtpFilledScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import HomeScreen from '../screens/home/HomeScreen';
import LocationScreen from '../screens/location/LocationScreen';
import GoBuddyScreen from '../screens/GoBuddyScreen';
import GoNewsScreen from '../screens/GoNewsScreen';
import OrderTrackingScreen from '../screens/OrderTrackingScreen';

const Stack = createStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="LoginEmpty" component={LoginEmptyScreen} />
      <Stack.Screen name="LoginTyping" component={LoginTypingScreen} />
      <Stack.Screen name="LoginFilled" component={LoginFilledScreen} />
      <Stack.Screen name="SignUpEmpty" component={SignUpEmptyScreen} />
      <Stack.Screen name="SignUpTyping1" component={SignUpTyping1Screen} />
      <Stack.Screen name="SignUpTyping2" component={SignUpTyping2Screen} />
      <Stack.Screen name="SignUpTyping3" component={SignUpTyping3Screen} />
      <Stack.Screen name="SignUpTyping" component={SignUpTypingScreen} />
      <Stack.Screen name="SignUpFilled" component={SignUpFilledScreen} />
      <Stack.Screen name="OtpEmpty" component={OtpEmptyScreen} />
      <Stack.Screen name="OtpTyping" component={OtpTypingScreen} />
      <Stack.Screen name="OtpFilled" component={OtpFilledScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Location" component={LocationScreen} />
      <Stack.Screen name="GoBuddy" component={GoBuddyScreen} />
      <Stack.Screen name="GoNews" component={GoNewsScreen} />
      <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigator;

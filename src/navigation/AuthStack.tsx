import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import semua layar dalam alur otentikasi
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import OtpVerificationScreen from '../screens/OtpVerificationScreen';
import SetupProfileScreen from '../screens/SetupProfileScreen';
import SetupFaceIdScreen from '../screens/SetupFaceIdScreen';
import SetupPinScreen from '../screens/SetupPinScreen';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Urutan alur pendaftaran dan login pengguna baru */}
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
      <Stack.Screen name="SetupProfile" component={SetupProfileScreen} />
      <Stack.Screen name="SetupFaceId" component={SetupFaceIdScreen} />
      <Stack.Screen name="SetupPin" component={SetupPinScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MySaldoScreen from '../screens/MySaldoScreen';
import TopUpScreen from '../screens/TopUpScreen';

export type SaldoStackParamList = {
  SaldoHome: undefined;
  TopUp: undefined;
};

const Stack = createNativeStackNavigator<SaldoStackParamList>();

const SaldoStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="SaldoHome" 
        component={MySaldoScreen} 
        options={{ headerShown: false }} // Sembunyikan header untuk layar utama saldo
      />
      <Stack.Screen 
        name="TopUp" 
        component={TopUpScreen} 
        options={{ title: 'Isi Saldo' }} // Tampilkan header untuk layar Top Up
      />
    </Stack.Navigator>
  );
};

export default SaldoStack;

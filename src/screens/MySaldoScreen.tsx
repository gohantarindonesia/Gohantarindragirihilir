import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

// Import komponen
import SaldoHeader from '../components/saldo/SaldoHeader';
import SaldoActionButtons from '../components/saldo/SaldoActionButtons';
import PromoBanner from '../components/saldo/PromoBanner';
import TransactionHistory from '../components/saldo/TransactionHistory';
import { Colors } from '../constants/theme';

const MySaldoScreen = () => {
  // Saldo ini bisa datang dari Redux atau API nantinya
  const currentBalance = 123456;

  return (
    <ScrollView style={styles.container}>
      <SaldoHeader balance={currentBalance} />
      <SaldoActionButtons />
      <PromoBanner />
      <TransactionHistory />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default MySaldoScreen;

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/theme';

const SaldoHeader = ({ balance }: { balance: number }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Saldo Anda</Text>
      <Text style={styles.balance}>Rp{balance.toLocaleString('id-ID')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  label: {
    color: 'white',
    fontSize: 16,
  },
  balance: {
    color: 'white',
    fontSize: 36,
    fontWeight: 'bold',
  },
});

export default SaldoHeader;

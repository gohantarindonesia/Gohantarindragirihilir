import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';

type Transaction = {
  id: string;
  type: 'in' | 'out';
  description: string;
  amount: number;
  date: string;
};

const mockTransactions: Transaction[] = [
  { id: '1', type: 'in', description: 'Top Up Saldo', amount: 50000, date: '12 Jul 2024' },
  { id: '2', type: 'out', description: 'Bayar GoFood', amount: 25000, date: '11 Jul 2024' },
  { id: '3', type: 'out', description: 'Bayar GoRide', amount: 12000, date: '10 Jul 2024' },
  { id: '4', type: 'in', description: 'Transfer dari Budi', amount: 30000, date: '09 Jul 2024' },
];

const TransactionItem = ({ item }: { item: Transaction }) => (
  <View style={styles.itemContainer}>
    <Ionicons 
      name={item.type === 'in' ? 'arrow-down-circle' : 'arrow-up-circle'}
      size={32} 
      color={item.type === 'in' ? Colors.success : Colors.destructive}
    />
    <View style={styles.itemDetails}>
      <Text style={styles.itemDescription}>{item.description}</Text>
      <Text style={styles.itemDate}>{item.date}</Text>
    </View>
    <Text 
      style={[styles.itemAmount, { color: item.type === 'in' ? Colors.success : Colors.destructive }]} >
      {item.type === 'in' ? '+' : '-'}Rp{item.amount.toLocaleString('id-ID')}
    </Text>
  </View>
);

const TransactionHistory = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Riwayat Transaksi</Text>
      <FlatList
        data={mockTransactions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <TransactionItem item={item} />}
        scrollEnabled={false} // Menonaktifkan scroll karena akan di-handle oleh ScrollView di layar utama
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.foreground,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 15,
  },
  itemDescription: {
    fontSize: 16,
    color: Colors.foreground,
  },
  itemDate: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  itemAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TransactionHistory;

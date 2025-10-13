import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/theme';

export interface Bill {
  id: string;
  billNumber: string;
  dueDate: string;
  totalAmount: number;
}

interface BillCardProps {
  bill: Bill;
  onPayNow: (bill: Bill) => void;
}

const formatCurrency = (amount: number) => {
  return `Rp${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
};

const BillCard: React.FC<BillCardProps> = ({ bill, onPayNow }) => {
  return (
    <View style={styles.card}>
      <View style={styles.detailsContainer}>
        <View style={styles.row}>
          <Text style={styles.label}>Nomor Tagihan</Text>
          <Text style={styles.value}>{bill.billNumber}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Jatuh Tempo</Text>
          <Text style={styles.value}>{bill.dueDate}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Total Tagihan</Text>
          <Text style={[styles.value, styles.totalAmount]}>{formatCurrency(bill.totalAmount)}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.payButton} onPress={() => onPayNow(bill)}>
        <Text style={styles.payButtonText}>Bayar Sekarang</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  detailsContainer: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  value: {
    fontSize: 14,
    color: Colors.foreground,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  payButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BillCard;

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/theme';

interface BottomBarProps {
  orderSummary: string;
  onCancel: () => void;
}

const BottomBar = ({ orderSummary, onCancel }: BottomBarProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <Text style={styles.summaryTitle}>Pesanan Anda</Text>
        <Text style={styles.summaryText}>{orderSummary}</Text>
      </View>
      <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
        <Text style={styles.cancelButtonText}>Batalkan</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    padding: 16,
    paddingBottom: 30, // Extra padding for home indicator
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsContainer: { flex: 1 },
  summaryTitle: { fontSize: 14, color: Colors.mutedForeground },
  summaryText: { fontSize: 16, fontWeight: 'bold' },
  cancelButton: { backgroundColor: Colors.danger, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  cancelButtonText: { color: '#fff', fontWeight: 'bold' },
});

export default BottomBar;
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../constants/theme';
import Watermark from '../components/Watermark';
import CreditLimitCard from '../components/finance/CreditLimitCard'; // <-- Path diperbarui
import BillCard, { Bill } from '../components/gopaylater/BillCard';

// --- DATA DUMMY ---
const DUMMY_BILLS: Bill[] = [
  { id: '1', billNumber: 'GPL-58XF-7890', dueDate: '28 Feb 2024', totalAmount: 345000 },
  { id: '2', billNumber: 'GPL-58XF-6543', dueDate: '28 Jan 2024', totalAmount: 152500 },
];

const TransactionHistoryItem = ({ icon, title, date, amount }: { icon: keyof typeof Ionicons.glyphMap, title: string, date: string, amount: string }) => (
  <View style={styles.historyItem}>
    <Ionicons name={icon} size={24} color={Colors.primary} style={styles.historyIcon} />
    <View style={styles.historyDetails}>
      <Text style={styles.historyTitle}>{title}</Text>
      <Text style={styles.historyDate}>{date}</Text>
    </View>
    <Text style={styles.historyAmount}>{amount}</Text>
  </View>
);

// --- Layar Utama ---
const GoPayLaterScreen = () => {
  const status = 'Aktif'; // Bisa diubah menjadi 'Belum Aktif'

  const handlePayNow = (bill: Bill) => {
    Alert.alert('Bayar Tagihan', `Anda akan membayar tagihan #${bill.billNumber} sebesar Rp${bill.totalAmount.toLocaleString('id-ID')}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>GoPayLater</Text>
          <View style={[styles.statusBadge, status === 'Aktif' ? styles.statusActive : styles.statusInactive]}>
            <Text style={styles.statusText}>{status}</Text>
          </View>
        </View>

        {/* Credit Limit Card */}
        <CreditLimitCard totalLimit={500000} usedLimit={120000} />

        {/* Bills Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tagihan Saya</Text>
          <FlatList
            data={DUMMY_BILLS}
            renderItem={({ item }) => <BillCard bill={item} onPayNow={handlePayNow} />}
            keyExtractor={(item) => item.id}
            scrollEnabled={false} // Menonaktifkan scroll karena sudah di dalam ScrollView
          />
        </View>

        {/* Transaction History Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
          <View style={styles.historyCard}>
            <TransactionHistoryItem icon="fast-food-outline" title="GoFood - McDonalds" date="20 Feb 2024" amount="-Rp75.000" />
            <TransactionHistoryItem icon="car-outline" title="GoRide" date="18 Feb 2024" amount="-Rp18.000" />
            <TransactionHistoryItem icon="storefront-outline" title="GoMart" date="15 Feb 2024" amount="-Rp27.000" />
             <TouchableOpacity style={styles.viewAllButton}>
                <Text style={styles.viewAllButtonText}>Lihat Semua Riwayat</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Watermark />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContainer: { paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.foreground },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  statusActive: { backgroundColor: '#d4edda', },
  statusInactive: { backgroundColor: '#f8d7da' },
  statusText: { fontWeight: 'bold', color: Colors.foreground },
  section: { marginTop: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.foreground, marginHorizontal: 16, marginBottom: 12 },
  historyCard: { backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 16 },
  historyItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  historyIcon: { marginRight: 16 },
  historyDetails: { flex: 1 },
  historyTitle: { fontSize: 16, color: Colors.foreground, fontWeight: '500' },
  historyDate: { fontSize: 12, color: Colors.mutedForeground, marginTop: 2 },
  historyAmount: { fontSize: 16, fontWeight: '600', color: Colors.foreground },
  viewAllButton: { paddingTop: 12, marginTop: 8, borderTopWidth: 1, borderTopColor: Colors.border, alignItems: 'center' },
  viewAllButtonText: { color: Colors.primary, fontWeight: 'bold' },
});

export default GoPayLaterScreen;

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { CreditCard, Landmark, QrCode, PlusCircle } from 'lucide-react-native';

// Data dummy untuk metode pembayaran
const DUMMY_METHODS = [
  { id: 'gopay', type: 'ewallet', name: 'GoPay', balance: 'Rp 123.456' },
  { id: 'card1', type: 'card', name: 'Visa **** 4321', isDefault: true },
  { id: 'card2', type: 'card', name: 'Mastercard **** 5678', isDefault: false },
];

/**
 * Layar untuk menampilkan dan mengelola metode pembayaran yang tersimpan.
 */
const PaymentMethodsScreen = ({ navigation }: any) => {

  const handleAddNew = () => {
    // Navigasi ke layar tambah metode pembayaran
    console.log('Navigasi ke AddNewPaymentScreen');
    // navigation.navigate('AddNewPayment');
  };

  const renderMethodIcon = (type: string) => {
    if (type === 'ewallet') return <Landmark size={24} color={Colors.primary} />;
    if (type === 'card') return <CreditCard size={24} color={Colors.foreground} />;
    return null;
  };

  const renderMethod = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.methodCard}>
      <View style={styles.methodIcon}>{renderMethodIcon(item.type)}</View>
      <View style={styles.methodDetails}>
        <Text style={styles.methodName}>{item.name}</Text>
        {item.balance && <Text style={styles.methodInfo}>{item.balance}</Text>}
      </View>
      {item.isDefault && <Text style={styles.defaultBadge}>Utama</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Metode Pembayaran</Text>
      </View>
      <FlatList
        data={DUMMY_METHODS}
        renderItem={renderMethod}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListFooterComponent={
          <TouchableOpacity style={styles.addNewButton} onPress={handleAddNew}>
            <PlusCircle size={22} color={Colors.primary} />
            <Text style={styles.addNewText}>Tambah Metode Pembayaran</Text>
          </TouchableOpacity>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  methodIcon: {
    marginRight: 16,
  },
  methodDetails: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  methodInfo: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginTop: 4,
  },
  defaultBadge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.primary,
    backgroundColor: Colors.primary + '20', // Warna primary dengan transparansi
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  addNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    padding: 20,
    backgroundColor: Colors.card,
    borderRadius: 12,
  },
  addNewText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginLeft: 12,
  },
});

export default PaymentMethodsScreen;

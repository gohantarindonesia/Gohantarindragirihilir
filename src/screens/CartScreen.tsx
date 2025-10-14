
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useCartStore } from '../store/cartStore';
import { useTheme } from '../constants/theme';
import CartItemCard from '../components/cart/CartItemCard';
import { formatCurrency } from '../utils/formatCurrency';
import { useFoodNavigation } from '../navigation/FoodStack';

const CartScreen = () => {
  const { Colors } = useTheme();
  const navigation = useFoodNavigation();
  const { items, totalPrice, clearCart } = useCartStore();

  const deliveryFee = 5000; // Contoh biaya pengiriman
  const totalOrder = totalPrice() + deliveryFee;

  const handleCheckout = () => {
    // Di sini Anda akan menavigasi ke alur checkout
    // Untuk saat ini, kita hanya akan log dan membersihkan keranjang
    console.log('Proceed to Checkout with total:', totalOrder);
    // clearCart(); 
    // navigation.navigate('OrderTracking', { orderId: 'some-dummy-order-id' });
  };

  if (items.length === 0) {
    return (
      <View style={[styles.container, styles.emptyContainer, { backgroundColor: Colors.background }]}>
        <Text style={[styles.emptyText, { color: Colors.mutedForeground }]}>Keranjang Anda kosong</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={[styles.continueShopping, { color: Colors.primary }]}>Lanjutkan belanja</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
            <FlatList
                data={items}
                renderItem={({ item }) => <CartItemCard item={item} />}
                keyExtractor={(item) => item.id}
                style={styles.list}
                scrollEnabled={false} // Menonaktifkan scroll FlatList di dalam ScrollView
            />

            <View style={[styles.summaryContainer, { backgroundColor: Colors.card }]}>
                <Text style={[styles.summaryTitle, { color: Colors.foreground }]}>Ringkasan Pesanan</Text>
                <View style={styles.summaryRow}>
                    <Text style={[styles.summaryLabel, { color: Colors.mutedForeground }]}>Subtotal</Text>
                    <Text style={[styles.summaryValue, { color: Colors.foreground }]}>{formatCurrency(totalPrice())}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={[styles.summaryLabel, { color: Colors.mutedForeground }]}>Biaya Pengiriman</Text>
                    <Text style={[styles.summaryValue, { color: Colors.foreground }]}>{formatCurrency(deliveryFee)}</Text>
                </View>
                <View style={[styles.summaryRow, styles.totalRow]}>
                    <Text style={[styles.summaryLabel, styles.totalLabel, { color: Colors.foreground }]}>Total</Text>
                    <Text style={[styles.summaryValue, styles.totalValue, { color: Colors.foreground }]}>{formatCurrency(totalOrder)}</Text>
                </View>
            </View>
        </ScrollView>
        <View style={[styles.footer, { backgroundColor: Colors.card, borderTopColor: Colors.border }]}>
            <TouchableOpacity 
                style={[styles.checkoutButton, { backgroundColor: Colors.primary }]} 
                onPress={handleCheckout}
            >
                <Text style={[styles.checkoutButtonText, { color: Colors.primaryForeground }]}>Lanjutkan ke Pembayaran</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
      padding: 16,
      paddingBottom: 100, // Memberi ruang untuk footer
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    marginBottom: 10,
  },
  continueShopping: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  list: {
    marginBottom: 20,
  },
  summaryContainer: {
    padding: 16,
    borderRadius: 12,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginTop: 10,
    paddingTop: 10,
  },
  totalLabel: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  totalValue: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: 16,
      borderTopWidth: 1,
  },
  checkoutButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CartScreen;

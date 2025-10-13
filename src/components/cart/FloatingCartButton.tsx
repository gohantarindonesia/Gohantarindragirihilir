import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const FloatingCartButton = () => {
  const navigation = useNavigation();
  // Sesuaikan pemilih ini berdasarkan struktur state cartSlice Anda
  const { totalQuantity, totalAmount } = useSelector((state: RootState) => state.cart);

  if (totalQuantity === 0) {
    return null; // Jangan tampilkan tombol jika keranjang kosong
  }

  const handlePress = () => {
    // Arahkan ke layar Keranjang Belanja Anda
    // navigation.navigate('Cart'); 
    console.log('Mengarahkan ke Keranjang');
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <View style={styles.quantityBadge}>
        <Text style={styles.quantityText}>{totalQuantity}</Text>
      </View>
      <Text style={styles.buttonText}>Lihat Keranjang</Text>
      <Text style={styles.priceText}>Rp {totalAmount.toLocaleString('id-ID')}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#4A90E2',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  quantityBadge: {
    backgroundColor: '#fff',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  quantityText: {
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  buttonText: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  priceText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FloatingCartButton;
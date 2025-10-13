// src/components/shop/ProductCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store/store';
import { addItemToCart } from '../../store/cartSlice';
import { Product } from '../../types'; // Pastikan tipe Product ini ada dan sesuai
import { Colors } from '../../constants/theme';

interface ProductCardProps {
  item: Product;
}

const ProductCard = ({ item }: ProductCardProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = () => {
    dispatch(addItemToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      itemType: 'shop', // Tipe item ini adalah 'shop'
      restaurantId: item.storeId, // storeId dikirim sebagai restaurantId ke slice
    }));
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.unit}>{item.unit}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>Rp{item.price.toLocaleString('id-ID')}</Text>
          <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    width: '48%', // Cocok untuk grid 2 kolom
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  infoContainer: {
    padding: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
  },
  unit: {
    fontSize: 12,
    color: Colors.mutedForeground,
    marginTop: 2,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  addButton: {
    backgroundColor: Colors.primary,
    width: 28, // Sedikit lebih besar untuk tap
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18, // Lebih besar agar terlihat jelas
    fontWeight: 'bold',
    lineHeight: 20, // Menyesuaikan posisi vertikal
  },
});

export default ProductCard;

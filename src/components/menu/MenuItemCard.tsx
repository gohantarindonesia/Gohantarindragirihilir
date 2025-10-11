// src/components/menu/MenuItemCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store/store';
import { addItemToCart } from '../../store/cartSlice';
import { MenuItem } from '../../types';
import { Colors } from '../../constants/theme';

interface MenuItemCardProps {
  item: MenuItem;
  restaurantId: string; // Tambahkan prop restaurantId
}

const MenuItemCard = ({ item, restaurantId }: MenuItemCardProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = () => {
    // Dispatch item ke Redux store
    dispatch(addItemToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      restaurantId: restaurantId, // Sertakan restaurantId
    }));
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>Rp {item.price.toLocaleString('id-ID')}</Text>
          <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fff', marginBottom: 16, borderRadius: 8, elevation: 2 },
  image: { width: 100, height: 100, borderRadius: 8 },
  infoContainer: { flex: 1, padding: 12, justifyContent: 'space-between' },
  name: { fontSize: 16, fontWeight: 'bold' },
  description: { fontSize: 12, color: Colors.mutedForeground },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 16, fontWeight: 'bold', color: Colors.primary },
  addButton: { backgroundColor: Colors.primary, width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default MenuItemCard;


import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useCartStore } from '../../store/cartStore';
import { useTheme } from '../../constants/theme';
import { formatCurrency } from '../../utils/formatCurrency';
import { Plus } from 'lucide-react-native';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard = ({ item }: MenuItemCardProps) => {
  const { Colors } = useTheme();
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(item);
  };

  return (
    <View style={[styles.card, { backgroundColor: Colors.card }]}>
        <View style={styles.infoContainer}>
            <Text style={[styles.name, { color: Colors.foreground }]}>{item.name}</Text>
            <Text style={[styles.description, { color: Colors.mutedForeground }]} numberOfLines={2}>{item.description}</Text>
            <View style={styles.footer}>
            <Text style={[styles.price, { color: Colors.primary }]}>{formatCurrency(item.price)}</Text>
            <TouchableOpacity style={[styles.addButton, { backgroundColor: Colors.primary }]} onPress={handleAddToCart}>
                <Plus size={16} color="white" />
            </TouchableOpacity>
            </View>
        </View>
        <Image source={{ uri: item.imageUrl }} style={styles.image} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginBottom: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 12,
    marginTop: 4,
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
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: '100%',
  },
});

export default MenuItemCard;

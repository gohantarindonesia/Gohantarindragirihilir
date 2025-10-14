
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useCartStore } from '../../store/cartStore';
import { useTheme } from '../../constants/theme';
import { formatCurrency } from '../../utils/formatCurrency';
import { Plus, Minus, Trash2 } from 'lucide-react-native';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string; 
}

interface CartItemCardProps {
  item: CartItem;
}

const CartItemCard = ({ item }: CartItemCardProps) => {
  const { Colors } = useTheme();
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCartStore();

  return (
    <View style={[styles.card, { backgroundColor: Colors.card }]}>
      {item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.image} />}
      <View style={styles.infoContainer}>
        <Text style={[styles.name, { color: Colors.foreground }]}>{item.name}</Text>
        <Text style={[styles.price, { color: Colors.primary }]}>{formatCurrency(item.price)}</Text>
      </View>
      <View style={styles.quantityControl}>
        <TouchableOpacity onPress={() => decreaseQuantity(item.id)} style={styles.button}>
            <Minus size={16} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.quantity, { color: Colors.foreground }]}>{item.quantity}</Text>
        <TouchableOpacity onPress={() => increaseQuantity(item.id)} style={styles.button}>
            <Plus size={16} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderRadius: 12,
    padding: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    padding: 8,
    borderRadius: 15,
    // backgroundColor: Colors.border,
  },
  quantity: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CartItemCard;


import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useCartStore } from '../../store/cartStore';
import { useNavigation } from '@react-navigation/native';
import { useFoodNavigation } from '../../navigation/FoodStack';
import { useTheme } from '../../constants/theme';
import { formatCurrency } from '../../utils/formatCurrency';
import { ShoppingBag } from 'lucide-react-native';

const FloatingCartButton = () => {
  const navigation = useFoodNavigation();
  const { Colors } = useTheme();
  const totalItems = useCartStore((state) => state.totalItems());
  const totalPrice = useCartStore((state) => state.totalPrice());

  if (totalItems === 0) {
    return null;
  }

  const handlePress = () => {
    navigation.navigate('Cart');
  };

  return (
    <TouchableOpacity 
      style={[styles.container, { backgroundColor: Colors.primary }]} 
      onPress={handlePress}
    >
        <View style={styles.iconContainer}>
            <ShoppingBag size={24} color={Colors.primary} />
            <View style={[styles.quantityBadge, { backgroundColor: Colors.card }]}>
                <Text style={[styles.quantityText, { color: Colors.primary }]}>{totalItems}</Text>
            </View>
        </View>
      <Text style={[styles.buttonText, { color: Colors.primaryForeground }]}>Lihat Keranjang</Text>
      <Text style={[styles.priceText, { color: Colors.primaryForeground }]}>{formatCurrency(totalPrice)}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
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
  iconContainer: {
      backgroundColor: 'white',
      borderRadius: 20,
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
  },
  quantityBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'white',
  },
  quantityText: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  buttonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FloatingCartButton;


import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { Star, Clock } from 'lucide-react-native'; // Menggunakan ikon dari Lucide
import { Restaurant } from '../../types';
import { useTheme } from '../../constants/theme';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress?: () => void;
}

const RestaurantCard = ({ restaurant, onPress }: RestaurantCardProps) => {
  const { Colors, Typography } = useTheme();
  const { name, image_url, rating, delivery_time, distance } = restaurant;

  const cardStyle: ViewStyle = {
    backgroundColor: Colors.card, 
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  };

  const nameStyle: TextStyle = {
    ...Typography.h3,
    color: Colors.foreground,
    marginBottom: 8,
  };

  const detailText: TextStyle = {
    ...Typography.body,
    color: Colors.mutedForeground,
    marginLeft: 4,
    marginRight: 12,
  };

  return (
    <TouchableOpacity style={cardStyle} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: image_url }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={nameStyle}>{name}</Text>
        <View style={styles.detailsRow}>
          <Star size={16} color={Colors.primary} fill={Colors.primary} />
          <Text style={[detailText, { color: Colors.foreground, fontWeight: 'bold' }]}>{rating.toFixed(1)}</Text>
          <Clock size={16} color={Colors.mutedForeground} />
          <Text style={detailText}>{delivery_time}</Text>
          <Text style={detailText}>{distance}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 140,
  },
  infoContainer: {
    padding: 12,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default RestaurantCard;

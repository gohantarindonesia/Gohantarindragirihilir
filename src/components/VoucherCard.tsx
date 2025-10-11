import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export interface Voucher {
  id: string;
  name: string;
  points: number;
  image: string;
}

interface VoucherCardProps {
  voucher: Voucher;
  onRedeem: (voucher: Voucher) => void;
}

const VoucherCard: React.FC<VoucherCardProps> = ({ voucher, onRedeem }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: voucher.image }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>{voucher.name}</Text>
        <View style={styles.pointsContainer}>
          <Ionicons name="diamond-outline" size={16} color={Colors.primary} />
          <Text style={styles.points}>{voucher.points.toLocaleString('id-ID')} Poin</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.redeemButton} onPress={() => onRedeem(voucher)}>
        <Text style={styles.redeemButtonText}>Tukar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 1,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  points: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
    marginLeft: 4,
  },
  redeemButton: {
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 8,
  },
  redeemButtonText: {
    color: Colors.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default VoucherCard;

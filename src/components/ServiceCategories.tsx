
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import {
  Car,
  Utensils,
  ShoppingCart,
  Newspaper,
  HeartPulse,
  Ticket,
  MoreHorizontal,
  Briefcase,
} from 'lucide-react-native';
import { useTheme } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';

const categories = [
  { id: '1', name: 'GoRide', icon: Car, color: '#00AA13', screen: 'GoRide' },
  { id: '2', name: 'GoFood', icon: Utensils, color: '#EF4444', screen: 'GoFood' },
  { id: '3', name: 'GoMart', icon: ShoppingCart, color: '#3B82F6', screen: 'GoMart' },
  { id: '4', name: 'GoNews', icon: Newspaper, color: '#F97316', screen: 'GoNews' },
  { id: '5', name: 'GoMed', icon: HeartPulse, color: '#10B981', screen: 'GoMed' },
  { id: '6', name: 'GoTix', icon: Ticket, color: '#8B5CF6', screen: 'GoTix' },
  { id: '7', name: 'GoCorp', icon: Briefcase, color: '#64748B', screen: 'GoCorp' },
  { id: '8', name: 'Lainnya', icon: MoreHorizontal, color: '#6B7280', screen: 'More' },
];

const ServiceCategories = () => {
  const { Colors, Typography } = useTheme();
  const navigation = useNavigation();

  const handlePress = (screen: string) => {
    navigation.navigate(screen as never);
  };

  const renderItem = ({ item }: { item: typeof categories[0] }) => (
    <TouchableOpacity 
      style={styles.categoryCard} 
      onPress={() => handlePress(item.screen)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: Colors.card, borderColor: Colors.border }]}>
        <item.icon size={28} color={item.color} />
      </View>
      <Text style={[Typography.caption, { color: Colors.foreground, textAlign: 'center' }]}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
        <Text style={[Typography.h2, { color: Colors.foreground, marginBottom: 16 }]}>Layanan Kami</Text>
        <FlatList
            data={categories}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={4}
            columnWrapperStyle={styles.row}
            scrollEnabled={false}
        />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  categoryCard: {
    alignItems: 'center',
    width: '23%', 
    marginBottom: 16,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
  },
});

export default ServiceCategories;

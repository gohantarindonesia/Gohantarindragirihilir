import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const categories = [
  { id: '1', name: 'Kebersihan', icon: 'trash-bin-outline' },
  { id: '2', name: 'Perbaikan', icon: 'build-outline' },
  { id: '3', name: 'Pipa', icon: 'water-outline' },
  { id: '4', name: 'Listrik', icon: 'flash-outline' },
  { id: '5', name: 'Lukisan', icon: 'color-palette-outline' },
  { id: '6', name: 'Taman', icon: 'leaf-outline' },
];

const ServiceCategories = () => {
  const renderItem = ({ item }: { item: typeof categories[0] }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Ionicons name={item.icon as any} size={32} color="#4A90E2" />
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kategori Layanan</Text>
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={3}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    marginHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
  categoryCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '31%', // Sedikit kurang dari 1/3 untuk memberikan ruang
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  categoryName: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
  },
});

export default ServiceCategories;
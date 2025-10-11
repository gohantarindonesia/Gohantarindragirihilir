import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/theme';
import Watermark from '../components/Watermark';
import ProductCard, { Product } from '../components/ProductCard';
import { Feather, Ionicons } from '@expo/vector-icons';

// --- Data Dummy ---
const DUMMY_CATEGORIES = ['Semua', 'Minuman', 'Makanan', 'Buah & Sayur', 'Daging', 'Rumah Tangga', 'Perawatan Diri'];
const DUMMY_PRODUCTS: Product[] = [
  { id: '1', name: 'Coca-Cola 1.5L', price: 15000, unit: 'per botol', image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2021/10/26/f7f0ac59-a297-447a-9694-39906c747942.jpg' },
  { id: '2', name: 'Indomie Goreng Original', price: 3000, unit: 'per pcs', image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2021/1/15/81992794-a1dc-4b76-9638-348935661665.jpg' },
  { id: '3', name: 'Apel Fuji Premium', price: 45000, unit: '1 kg', image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2022/8/2/f1c7e9b0-3b6d-4b8b-821f-0e8d0e8d0e8d.jpg' },
  { id: '4', name: 'Minyak Goreng Sania 2L', price: 38000, unit: 'per pouch', image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2022/3/2/f1b2c3d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d.jpg' },
  { id: '5', name: 'Susu UHT Full Cream 1L', price: 20000, unit: 'per kotak', image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2022/8/2/f1c7e9b0-3b6d-4b8b-821f-0e8d0e8d0e8d.jpg' },
  { id: '6', name: 'Daging Sapi Slice 500g', price: 65000, unit: 'per pack', image: 'https://images.tokopedia.net/img/cache/700/VqbcmM/2022/8/2/f1c7e9b0-3b6d-4b8b-821f-0e8d0e8d0e8d.jpg' },
];

// --- Komponen Internal ---
const SearchBar = () => (
  <View style={styles.searchContainer}>
    <Feather name="search" size={20} color={Colors.mutedForeground} style={styles.searchIcon} />
    <TextInput placeholder="Cari produk di GoMart..." style={styles.searchInput} />
  </View>
);

const CategoryTabs = ({ selected, setSelected }: { selected: string; setSelected: (c: string) => void }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContainer}>
    {DUMMY_CATEGORIES.map(category => (
      <TouchableOpacity key={category} onPress={() => setSelected(category)} style={[styles.tab, selected === category && styles.tabSelected]}>
        <Text style={[styles.tabText, selected === category && styles.tabTextSelected]}>{category}</Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const Banner = () => (
  <View style={styles.bannerContainer}>
    <Image source={{ uri: 'https://cdn.dribbble.com/users/1053428/screenshots/14732235/media/f5d6f65a7850553b347f87c4331b2c68.png' }} style={styles.bannerImage} />
    <View style={styles.bannerTextContainer}>
      <Text style={styles.bannerTitle}>Promo Spesial!</Text>
      <Text style={styles.bannerSubtitle}>Diskon hingga 40% untuk kebutuhan harian.</Text>
    </View>
  </View>
);

// --- Layar Utama ---
const GoMartScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const handleAddToCart = (product: Product) => {
    console.log('Added to cart:', product.name);
    // Di sini Anda bisa menambahkan logika untuk menambahkan produk ke keranjang belanja (mis: Redux)
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.headerContainer}>
            <Ionicons name="arrow-back" size={24} color={Colors.foreground} />
            <Text style={styles.headerTitle}>GoMart</Text>
            <Ionicons name="cart-outline" size={24} color={Colors.foreground} />
        </View>

        <FlatList
            ListHeaderComponent={
                <>
                    <SearchBar />
                    <CategoryTabs selected={selectedCategory} setSelected={setSelectedCategory} />
                    <Banner />
                    <Text style={styles.productListHeader}>Paling Laris</Text>
                </>
            }
            data={DUMMY_PRODUCTS}
            renderItem={({ item }) => <ProductCard product={item} onAddToCart={handleAddToCart} />}
            keyExtractor={item => item.id}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.gridContainer}
            ListFooterComponent={<Watermark />}
        />
    </SafeAreaView>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.foreground },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 30,
    margin: 16,
    paddingHorizontal: 16,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 48, fontSize: 16 },
  tabsContainer: { paddingHorizontal: 16, paddingBottom: 16 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, marginRight: 8, borderRadius: 20, backgroundColor: Colors.background },
  tabSelected: { backgroundColor: Colors.primary },
  tabText: { color: Colors.foreground, fontWeight: '600' },
  tabTextSelected: { color: '#fff' },
  bannerContainer: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    height: 120,
    backgroundColor: Colors.primary,
  },
  bannerImage: { width: '100%', height: '100%', position: 'absolute' },
  bannerTextContainer: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'rgba(0,0,0,0.3)' },
  bannerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  bannerSubtitle: { color: '#fff', opacity: 0.9 },
  productListHeader: { fontSize: 18, fontWeight: 'bold', paddingHorizontal: 16, marginTop: 24, marginBottom: 8 },
  gridContainer: { paddingHorizontal: 8 },
});

export default GoMartScreen;

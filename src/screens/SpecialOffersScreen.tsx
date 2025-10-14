import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/theme';

// Data dummy untuk penawaran spesial
const DUMMY_OFFERS = [
  { id: '1', title: 'Diskon 50% GoFood Festival', description: 'Nikmati setengah harga di semua merchant.', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/offers/offer1.jpg' },
  { id: '2', title: 'Cashback 30% GoPay', description: 'Bayar apa saja pakai GoPay, dapatkan cashback.', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/offers/offer2.jpg' },
  { id: '3', title: 'Gratis Ongkir GoSend', description: 'Kirim barang ke seluruh kota tanpa biaya ongkir.', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/offers/offer3.jpg' },
  { id: '4', title: 'Voucher GoRide Rp 10.000', description: 'Perjalanan lebih hemat dengan voucher potongan.', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/offers/offer4.jpg' },
];

/**
 * Layar untuk menampilkan semua penawaran dan promo spesial.
 */
const SpecialOffersScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredOffers, setFilteredOffers] = useState(DUMMY_OFFERS);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredOffers(DUMMY_OFFERS);
    } else {
      const lowercasedQuery = query.toLowerCase();
      const newFilteredOffers = DUMMY_OFFERS.filter(offer =>
        offer.title.toLowerCase().includes(lowercasedQuery) ||
        offer.description.toLowerCase().includes(lowercasedQuery)
      );
      setFilteredOffers(newFilteredOffers);
    }
  };

  const renderOffer = ({ item }: { item: typeof DUMMY_OFFERS[0] }) => (
    <View style={styles.offerCard}>
      <Image source={{ uri: item.imageUrl }} style={styles.offerImage} />
      <View style={styles.offerDetails}>
        <Text style={styles.offerTitle}>{item.title}</Text>
        <Text style={styles.offerDescription}>{item.description}</Text>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Promo tidak ditemukan</Text>
      <Text style={styles.emptySubtitle}>Coba cari dengan kata kunci lain.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Penawaran Spesial</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari promo menarik..."
          placeholderTextColor={Colors.mutedForeground}
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>
      <FlatList
        data={filteredOffers}
        renderItem={renderOffer}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    marginBottom: 16,
  },
  searchInput: {
    height: 50,
    backgroundColor: Colors.card,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.foreground,
  },
  listContainer: {
    padding: 16,
  },
  offerCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  offerImage: {
    width: '100%',
    height: 150,
  },
  offerDetails: {
    padding: 16,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  offerDescription: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.mutedForeground,
    marginTop: 8,
  },
});

export default SpecialOffersScreen;

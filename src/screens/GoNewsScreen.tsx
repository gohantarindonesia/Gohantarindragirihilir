import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '../constants/theme';
import Watermark from '../components/Watermark';
import ArticleCard from '../components/news/ArticleCard'; // <-- Path diperbarui
import { Article } from '../types';                       // <-- Path diperbarui

// --- DATA DUMMY ---
const DUMMY_ARTICLES: Article[] = [
  { id: '1', title: 'Diskon Besar GoFood: Pesta Makan Hemat Seharian!', source: 'GoFood Blog', date: '12 Jam lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/gofood-promo.jpg', category: 'Promo' },
  { id: '2', title: 'Jalanan Jakarta Kembali Macet di Hari Kerja Pertama', source: 'CNN Indonesia', date: '2 Jam lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/jakarta-traffic.jpg', category: 'Berita' },
  { id: '3', title: 'Film Terbaru "Ancika 1995" Tembus 1 Juta Penonton', source: 'Detik Hot', date: '1 Hari lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/ancika-movie.jpg', category: 'Hiburan' },
  { id: '4', title: 'Tips Tampil Stylish dengan Budget Terbatas ala Gojek', source: 'Gojek Lifestyle', date: '3 Hari lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/fashion-tips.jpg', category: 'Gaya Hidup' },
  { id: '5', title: 'Cashback 50% untuk Perjalanan GoRide ke Kantor', source: 'GoPay Promo', date: 'Baru saja', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/goride-promo.jpg', category: 'Promo' },
  { id: '6', title: 'Pemerintah Umumkan Aturan Baru Ganjil Genap', source: 'Kompas.com', date: '5 Jam lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/ganjil-genap.jpg', category: 'Berita' },
  { id: '7', title: 'Rekomendasi Kafe 'Work From Anywhere' di Jakarta Selatan', source: 'Gojek Guide', date: 'Kemarin', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/wfc-cafe.jpg', category: 'Gaya Hidup' },
];

const CATEGORIES = ['Semua', 'Berita', 'Promo', 'Hiburan', 'Gaya Hidup'];

// --- Layar Utama ---
const GoNewsScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Semua') {
      return DUMMY_ARTICLES;
    }
    return DUMMY_ARTICLES.filter(article => article.category === selectedCategory);
  }, [selectedCategory]);

  const handleArticlePress = (article: Article) => {
    Alert.alert('Buka Artikel', `Membuka: "${article.title}"`);
    // Di aplikasi nyata, ini akan menavigasi ke layar detail artikel
    // atau membuka WebView
  };

  const renderCategoryTab = (category: string) => (
    <TouchableOpacity
      key={category}
      style={[styles.tab, selectedCategory === category && styles.tabActive]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text style={[styles.tabText, selectedCategory === category && styles.tabTextActive]}>
        {category}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>GoNews</Text>
      </View>

      {/* Tab Kategori */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
          {CATEGORIES.map(renderCategoryTab)}
        </ScrollView>
      </View>

      {/* Daftar Artikel */}
      <FlatList
        data={filteredArticles}
        renderItem={({ item }) => <ArticleCard article={item} onPress={handleArticlePress} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>Tidak ada artikel dalam kategori ini.</Text>}
        ListFooterComponent={<Watermark />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.foreground },
  tabContainer: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  tabScroll: { paddingHorizontal: 16, alignItems: 'center' },
  tab: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: Colors.card, marginRight: 10, borderWidth: 1, borderColor: Colors.border },
  tabActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  tabText: { color: Colors.foreground, fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  listContainer: { paddingTop: 8, paddingBottom: 16 },
  emptyText: { textAlign: 'center', marginTop: 48, color: Colors.mutedForeground, fontSize: 16 },
});

export default GoNewsScreen;

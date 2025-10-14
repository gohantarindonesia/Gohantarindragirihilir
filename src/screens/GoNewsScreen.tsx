import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TouchableOpacity, Alert, ActivityIndicator, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';

import { Colors } from '../constants/theme';
import Watermark from '../components/Watermark';
import ArticleCard from '../components/news/ArticleCard';
import { Article } from '../types';
import { RootState, AppDispatch } from '../store/store'; // <-- 1. Impor tipe untuk Redux
import { fetchNews } from '../store/newsSlice';       // <-- 2. Impor action thunk

const CATEGORIES = ['Semua', 'Berita', 'Promo', 'Hiburan', 'Gaya Hidup'];

// --- Layar Utama ---
const GoNewsScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const dispatch = useDispatch<AppDispatch>();

  // 3. Mengambil data dari Redux store
  const { articles, status, error } = useSelector((state: RootState) => state.news);

  // 4. Mengambil data saat komponen pertama kali dimuat
  useEffect(() => {
    // Hanya mengambil data jika statusnya masih 'idle' untuk menghindari pengambilan berulang
    if (status === 'idle') {
      dispatch(fetchNews());
    }
  }, [dispatch, status]);

  // 5. Memoization untuk memfilter artikel berdasarkan kategori yang dipilih
  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Semua') {
      return articles;
    }
    return articles.filter(article => article.category === selectedCategory);
  }, [selectedCategory, articles]); // Bergantung pada artikel dari Redux

  const handleArticlePress = (article: Article) => {
    Alert.alert('Buka Artikel', `Membuka: "${article.title}"`);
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

  // 6. Fungsi untuk merender konten utama berdasarkan status
  const renderContent = () => {
    if (status === 'loading') {
      return <ActivityIndicator size="large" color={Colors.primary} style={styles.centered} />;
    }

    if (status === 'failed') {
      return (
        <View style={styles.centered}>
          <Text style={styles.errorText}>Gagal memuat berita.</Text>
          <Text style={styles.errorSubText}>{error}</Text>
          <Button title="Coba Lagi" onPress={() => dispatch(fetchNews())} color={Colors.primary} />
        </View>
      );
    }

    return (
      <FlatList
        data={filteredArticles}
        renderItem={({ item }) => <ArticleCard article={item} onPress={handleArticlePress} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>Tidak ada artikel dalam kategori ini.</Text>}
        ListFooterComponent={<Watermark />}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>GoNews</Text>
      </View>

      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
          {CATEGORIES.map(renderCategoryTab)}
        </ScrollView>
      </View>

      {/* Merender konten (list, loading, atau error) */}
      {renderContent()}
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
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  errorText: { fontSize: 18, color: Colors.destructive, fontWeight: 'bold', marginBottom: 8 },
  errorSubText: { fontSize: 14, color: Colors.mutedForeground, textAlign: 'center', marginBottom: 20 },
});

export default GoNewsScreen;

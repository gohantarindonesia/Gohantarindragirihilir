import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper'; // Impor Text dan useTheme
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import SpecialOffers from '../components/SpecialOffers';
import ServiceCategories from '../components/ServiceCategories';

const HomeScreen = () => {
  const { colors } = useTheme(); // Akses objek tema

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.surfaceVariant }]}>
      <Header />
      <SearchBar />
      <View style={styles.padding}>
        <Text variant="headlineSmall" style={{ color: colors.primary, marginBottom: 8 }}>
          Selamat Datang di GoHantar!
        </Text>
        <Text variant="bodyMedium" style={{ color: colors.placeholder, marginBottom: 16 }}>
          Solusi lengkap untuk kebutuhan harian Anda.
        </Text>
        <Button 
          icon="rocket" 
          mode="contained" 
          onPress={() => console.log('Tombol Paper Ditekan!')}
        >
          Coba Tombol Paper
        </Button>
      </View>
      <SpecialOffers />
      <ServiceCategories />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  padding: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
});

export default HomeScreen;

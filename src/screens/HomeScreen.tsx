import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import SpecialOffers from '../components/SpecialOffers';
import ServiceCategories from '../components/ServiceCategories';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header />
      <SearchBar />
      <SpecialOffers />
      <ServiceCategories />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default HomeScreen;
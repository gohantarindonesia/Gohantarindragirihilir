import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const offers = [
  { id: '1', image: 'https://via.placeholder.com/300x150.png?text=Offer+1' },
  { id: '2', image: 'https://via.placeholder.com/300x150.png?text=Offer+2' },
  { id: '3', image: 'https://via.placeholder.com/300x150.png?text=Offer+3' },
];

const SpecialOffers = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Penawaran Spesial</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {offers.map(offer => (
          <View key={offer.id} style={styles.offerCard}>
            <Image source={{ uri: offer.image }} style={styles.offerImage} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 10,
  },
  offerCard: {
    width: width * 0.8,
    height: 150,
    marginLeft: 20,
    borderRadius: 10,
    overflow: 'hidden',
  },
  offerImage: {
    width: '100%',
    height: '100%',
  },
});

export default SpecialOffers;
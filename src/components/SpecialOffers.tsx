
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import { useTheme } from '../constants/theme';

const { width } = Dimensions.get('window');

const offers = [
  { id: '1', image: 'https://via.placeholder.com/300x150.png?text=Diskon+Makan+30%' },
  { id: '2', image: 'https://via.placeholder.com/300x150.png?text=Gratis+Ongkir' },
  { id: '3', image: 'https://via.placeholder.com/300x150.png?text=Cashback+GoPay' },
];

const SpecialOffers = () => {
  const { Colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: Colors.foreground }]}>Penawaran Spesial</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        {offers.map((offer) => (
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
    marginVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 12,
  },
  scrollViewContent: {
    paddingLeft: 16,
    paddingRight: 8, // To give some space at the end
  },
  offerCard: {
    width: width * 0.8,
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 8,
  },
  offerImage: {
    width: '100%',
    height: '100%',
  },
});

export default SpecialOffers;

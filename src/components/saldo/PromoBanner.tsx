import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors } from '../../constants/theme';

const PromoBanner = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: 'https://via.placeholder.com/350x100.png/007bff/FFFFFF?text=Promo+Spesial+Top+Up' }} 
        style={styles.bannerImage}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    alignItems: 'center',
  },
  bannerImage: {
    width: '100%',
    height: 100,
    borderRadius: 8,
  },
});

export default PromoBanner;

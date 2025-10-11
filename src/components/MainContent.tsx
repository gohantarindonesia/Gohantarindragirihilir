import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Colors, Typography } from '../constants/theme';

const MainContent = () => {
  return (
    <View style={styles.mainContent}>
      {/* Menggunakan require untuk aset lokal */}
      <Image source={require('../assets/images/gojek-welcome.png')} style={styles.illustration} />
      <Text style={[styles.title, Typography.title]}>Selamat datang di Gohantar!</Text>
      <Text style={[styles.subtitle, Typography.subtitle]}>
        Aplikasi yang buat hidupmu lebih nyaman. Siap bantu kebutuhanmu, kapan pun, di mana pun.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
  title: {
    marginTop: 24,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export default MainContent;
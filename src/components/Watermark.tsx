import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';

const Watermark = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.smallText}>from</Text>
      <Text style={styles.largeText}>CENDIKIAWAN STUDIO INDRAGIRI</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 'auto', // Mendorong watermark ke bawah
  },
  smallText: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  largeText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
});

export default Watermark;

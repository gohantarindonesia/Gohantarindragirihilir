import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Colors } from '../constants/theme';

const TopUpScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Halaman Top Up</Text>
      <Text style={styles.subtitle}>Integrasikan payment gateway Anda di sini.</Text>
      <Button title="Kembali" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.foreground,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.mutedForeground,
    textAlign: 'center',
    marginBottom: 20,
  },
});

export default TopUpScreen;

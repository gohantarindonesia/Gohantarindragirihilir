import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MapPin, User } from 'lucide-react-native';
import { useTheme } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';

const Header = () => {
  const { Colors } = useTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: Colors.card }]}>
      <TouchableOpacity style={styles.locationContainer}>
        <MapPin size={24} color={Colors.primary} />
        <Text style={[styles.locationText, { color: Colors.foreground }]}>Lokasi Anda</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Profile' as never)}>
        <User size={32} color={Colors.foreground} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50, // Adjust for status bar
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Header;

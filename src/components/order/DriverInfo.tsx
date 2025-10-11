import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';

interface DriverInfoProps {
  name: string;
  plateNumber: string;
  imageUrl: string;
}

const DriverInfo = ({ name, plateNumber, imageUrl }: DriverInfoProps) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUrl }} style={styles.avatar} />
      <View style={styles.driverDetails}>
        <Text style={styles.driverName}>{name}</Text>
        <Text style={styles.plateNumber}>{plateNumber}</Text>
      </View>
      <View style={styles.contactButtons}>
        <TouchableOpacity style={styles.iconButton} onPress={() => console.log('Call driver')}>
          <Ionicons name="call" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={() => console.log('Chat with driver')}>
          <Ionicons name="chatbubble-ellipses" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Dummy import untuk TouchableOpacity jika belum ada
import { TouchableOpacity } from 'react-native-gesture-handler';

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#fff' },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  driverDetails: { flex: 1, marginLeft: 12 },
  driverName: { fontSize: 16, fontWeight: 'bold' },
  plateNumber: { fontSize: 14, color: Colors.mutedForeground },
  contactButtons: { flexDirection: 'row' },
  iconButton: { marginLeft: 16, padding: 8 },
});

export default DriverInfo;
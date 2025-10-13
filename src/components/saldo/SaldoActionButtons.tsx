import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';

const ActionButton = ({ icon, label }: { icon: keyof typeof Ionicons.glyphMap, label: string }) => (
  <TouchableOpacity style={styles.buttonContainer}>
    <Ionicons name={icon} size={28} color={Colors.primary} />
    <Text style={styles.buttonLabel}>{label}</Text>
  </TouchableOpacity>
);

const SaldoActionButtons = () => {
  return (
    <View style={styles.container}>
      <ActionButton icon="arrow-up-circle" label="Top Up" />
      <ActionButton icon="send" label="Kirim" />
      <ActionButton icon="receipt" label="History" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  buttonLabel: {
    marginTop: 5,
    color: Colors.foreground,
    fontSize: 14,
  },
});

export default SaldoActionButtons;

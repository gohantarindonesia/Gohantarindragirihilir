
import React from 'react';
import { View, TextInput, StyleSheet, ViewStyle } from 'react-native';
import { Search } from 'lucide-react-native';
import { useTheme } from '../constants/theme';

interface SearchBarProps {
  placeholder?: string;
  style?: ViewStyle;
}

const SearchBar = ({ placeholder = "Cari layanan, makanan, & tujuan", style }: SearchBarProps) => {
  const { Colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: Colors.card, borderColor: Colors.border }, style]}>
      <Search size={22} color={Colors.mutedForeground} style={styles.icon} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={Colors.mutedForeground}
        style={[styles.input, { color: Colors.foreground }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
    borderWidth: 1,
    marginVertical: 16,
    marginHorizontal: 16,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
});

export default SearchBar;

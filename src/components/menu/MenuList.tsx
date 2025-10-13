import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import MenuItemCard, { MenuItem } from './MenuItemCard';

interface MenuListProps {
  items: MenuItem[];
}

const MenuList = ({ items }: MenuListProps) => {
  return (
    <FlatList
      data={items}
      renderItem={({ item }) => <MenuItemCard item={item} />}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
});

export default MenuList;
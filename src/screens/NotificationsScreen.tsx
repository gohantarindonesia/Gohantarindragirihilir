import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { NotificationContent } from 'expo-notifications';
import { Colors } from '../constants/theme';

const NotificationItem = ({ item }: { item: NotificationContent }) => (
  <View style={styles.itemContainer}>
    <Text style={styles.itemTitle}>{item.title}</Text>
    {item.body && <Text style={styles.itemBody}>{item.body}</Text>}
  </View>
);

const NotificationsScreen = () => {
  const { list: notifications } = useSelector((state: RootState) => state.notifications);

  return (
    <FlatList
      data={notifications}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) => <NotificationItem item={item} />}
      contentContainerStyle={styles.container}
      ListEmptyComponent={() => (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Belum ada notifikasi.</Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.background,
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  itemBody: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.mutedForeground,
  },
});

export default NotificationsScreen;

import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../constants/theme';
import { Post } from '../types'; // <-- 1. Impor dari types
import Watermark from '../components/Watermark';
import PostCard from '../components/community/PostCard'; // <-- 2. Impor dari lokasi baru

// --- DATA DUMMY (disesuaikan dengan interface Post baru) ---
const DUMMY_POSTS_DATA: Post[] = [
  {
    id: '1',
    userName: 'Budi Santoso',
    userAvatar: 'https://i.pravatar.cc/150?u=budi',
    time: '15 menit lalu',
    text: 'Ada yang tahu info kost di sekitaran Jl. Sudirman? Budget maks 1jt/bulan. Butuh cepat!',
    likes: 12,
  },
  {
    id: '2',
    userName: 'Citra Lestari',
    userAvatar: 'https://i.pravatar.cc/150?u=citra',
    time: '1 jam lalu',
    text: 'Lagi cari teman mabar ML, rank Legend. Siapa mau join? Langsung add ya, ID: CitraGamer',
    imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/misc/mlbb-promo.jpg',
    likes: 45,
  },
  {
    id: '3',
    userName: 'Driver Ojol',
    userAvatar: 'https://i.pravatar.cc/150?u=driver',
    time: '3 jam lalu',
    text: 'Hati-hati di jalan, ada razia di dekat alun-alun kota. Tetap patuhi rambu lalu lintas ya.',
    likes: 102,
  },
];

const GoBuddyScreen = () => {
  const [posts, setPosts] = useState(DUMMY_POSTS_DATA);

  const handleNewPost = () => {
    Alert.alert('Fitur Dalam Pengembangan', 'Fungsi untuk membuat postingan baru akan segera hadir!');
  };

  // --- 4. Fungsi untuk menangani aksi 'like' ---
  const handleLike = (postId: string) => {
    console.log(`Menyukai postingan dengan ID: ${postId}. Di aplikasi nyata, ini akan memanggil API.`);
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const renderHeader = () => (
    <View>
      <View style={styles.header}>
        <View>
          <Text style={styles.locationLabel}>Lokasi Anda</Text>
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={20} color={Colors.primary} />
            <Text style={styles.locationText}>Tembilahan kota</Text>
            <Ionicons name="chevron-down" size={16} color={Colors.foreground} style={{ marginLeft: 4 }}/>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.postButton} onPress={handleNewPost}>
        <Ionicons name="create-outline" size={22} color={Colors.primary} />
        <Text style={styles.postButtonText}>Buat Postingan Baru</Text>
      </TouchableOpacity>

      <View style={styles.feedSeparator} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
        <FlatList
            data={posts} // <-- Menggunakan state
            renderItem={({ item }) => <PostCard post={item} onLike={handleLike} />} // <-- 5. Meneruskan onLike
            keyExtractor={(item) => item.id}
            ListHeaderComponent={renderHeader}
            ListFooterComponent={<Watermark />}
            contentContainerStyle={styles.listContainer}
        />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  listContainer: { paddingBottom: 16 },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 },
  locationLabel: { color: Colors.mutedForeground, fontSize: 12 },
  locationContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locationText: { fontSize: 18, fontWeight: 'bold', color: Colors.foreground, marginLeft: 6 },
  postButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  postButtonText: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  feedSeparator: {
    height: 12,
    backgroundColor: Colors.border,
    marginVertical: 16,
  },
});

export default GoBuddyScreen;

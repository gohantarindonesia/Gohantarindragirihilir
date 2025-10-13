// src/components/community/PostCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Post } from '../../types';
import { Colors } from '../../constants/theme';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
}

const PostCard = ({ post, onLike }: PostCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: post.userAvatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{post.userName}</Text>
          <Text style={styles.time}>{post.time}</Text>
        </View>
      </View>
      <Text style={styles.postText}>{post.text}</Text>
      {post.imageUrl && <Image source={{ uri: post.imageUrl }} style={styles.postImage} />}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => onLike(post.id)}>
          <Ionicons name="heart-outline" size={20} color={Colors.mutedForeground} />
          <Text style={styles.actionText}>{post.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={20} color={Colors.mutedForeground} />
          <Text style={styles.actionText}>Komentar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, padding: 16, borderRadius: 12, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1}, shadowOpacity: 0.05, shadowRadius: 2 },
  header: { flexDirection: 'row', alignItems: 'center', paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12, backgroundColor: Colors.border },
  userInfo: { flex: 1 },
  userName: { fontWeight: 'bold', color: Colors.foreground },
  time: { fontSize: 12, color: Colors.mutedForeground },
  postText: { marginVertical: 16, fontSize: 15, lineHeight: 22, color: Colors.foreground },
  postImage: { width: '100%', height: 200, borderRadius: 8, marginTop: 4, backgroundColor: Colors.border },
  actions: { flexDirection: 'row', paddingTop: 12, alignItems: 'center' },
  actionButton: { flexDirection: 'row', alignItems: 'center', marginRight: 24 },
  actionText: { marginLeft: 8, color: Colors.mutedForeground, fontWeight: '500' },
});

export default PostCard;

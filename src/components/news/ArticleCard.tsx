import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Article } from '../../types';
import { Colors } from '../../constants/theme';

interface ArticleCardProps {
  article: Article;
  onPress: (article: Article) => void;
}

const ArticleCard = ({ article, onPress }: ArticleCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(article)}>
      <Image source={{ uri: article.imageUrl }} style={styles.image} />
      <View style={styles.contentContainer}>
        <Text style={styles.title} numberOfLines={2}>{article.title}</Text>
        <View style={styles.footer}>
          <Text style={styles.source}>{article.source}</Text>
          <Text style={styles.date}>{article.date}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { 
    backgroundColor: '#fff', 
    flexDirection: 'row', 
    marginHorizontal: 16, 
    marginVertical: 8, 
    borderRadius: 12, 
    elevation: 3, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
  },
  image: { 
    width: 110, 
    height: 110, 
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  contentContainer: { 
    flex: 1, 
    padding: 12, 
    justifyContent: 'space-between' 
  },
  title: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: Colors.foreground,
  },
  footer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 8,
  },
  source: { 
    fontSize: 12, 
    color: Colors.primary, 
    fontWeight: '600' 
  },
  date: { 
    fontSize: 12, 
    color: Colors.mutedForeground 
  },
});

export default ArticleCard;

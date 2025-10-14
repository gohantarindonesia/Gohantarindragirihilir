import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { Star, MessageSquare } from 'lucide-react-native';

const StarRating = ({ rating, setRating }: { rating: number, setRating: (r: number) => void }) => {
  return (
    <View style={styles.starContainer}>
      {[1, 2, 3, 4, 5].map((index) => (
        <TouchableOpacity key={index} onPress={() => setRating(index)}>
          <Star
            size={40}
            color={index <= rating ? Colors.primary : Colors.mutedForeground}
            fill={index <= rating ? Colors.primary : 'transparent'}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

/**
 * Layar untuk memberikan rating dan ulasan pada pesanan yang telah selesai.
 */
const RatingAndReviewScreen = ({ navigation, route }: any) => {
  // const { orderId, driverName, restaurantName } = route.params;
  const orderId = 'ORD12345';
  const driverName = 'Budi Santoso';
  const restaurantName = 'Sate Ayam Pak Kumis';

  const [foodRating, setFoodRating] = useState(0);
  const [driverRating, setDriverRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmitReview = () => {
    console.log(`Review untuk Order ${orderId}:`);
    console.log(` - Rating Makanan: ${foodRating}`);
    console.log(` - Rating Pengemudi: ${driverRating}`);
    console.log(` - Ulasan: ${review}`);
    // Logika untuk mengirim review ke server
    navigation.goBack();
  };

  const isFormComplete = foodRating > 0 && driverRating > 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Beri Penilaian</Text>
          <Text style={styles.subtitle}>Bagaimana pengalaman pesanan Anda di {restaurantName}?</Text>
        </View>

        {/* Food Rating */}
        <View style={styles.ratingSection}>
          <Text style={styles.sectionTitle}>Penilaian Makanan</Text>
          <StarRating rating={foodRating} setRating={setFoodRating} />
        </View>

        {/* Driver Rating */}
        <View style={styles.ratingSection}>
          <Text style={styles.sectionTitle}>Penilaian Pengemudi: {driverName}</Text>
          <StarRating rating={driverRating} setRating={setDriverRating} />
        </View>

        {/* Review Input */}
        <View style={styles.reviewSection}>
          <Text style={styles.sectionTitle}>Tulis Ulasan (Opsional)</Text>
          <View style={styles.textInputContainer}>
            <MessageSquare size={20} color={Colors.mutedForeground} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              value={review}
              onChangeText={setReview}
              placeholder="Bagikan pengalaman Anda..."
              placeholderTextColor={Colors.mutedForeground}
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            title="Kirim Penilaian"
            onPress={handleSubmitReview}
            disabled={!isFormComplete}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContainer: { padding: 24 },
  header: { alignItems: 'center', marginBottom: 32 },
  title: { fontSize: 28, fontWeight: 'bold', color: Colors.foreground },
  subtitle: { fontSize: 16, color: Colors.mutedForeground, textAlign: 'center', marginTop: 8 },
  ratingSection: { marginBottom: 32, alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.foreground, marginBottom: 16 },
  starContainer: { flexDirection: 'row', justifyContent: 'space-around', width: '80%' },
  reviewSection: { marginBottom: 32 },
  textInputContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputIcon: { marginRight: 12, marginTop: 4 },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.foreground,
    textAlignVertical: 'top',
    height: 100,
  },
  footer: {},
});

export default RatingAndReviewScreen;

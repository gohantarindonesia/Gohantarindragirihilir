import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { Ticket } from 'lucide-react-native';

// Data dummy untuk promosi
const DUMMY_PROMOTIONS = [
  { id: 'promo1', code: 'GOPAYHEMAT', title: 'Cashback 20% GoPay', description: 'Maks. cashback Rp 10.000 untuk semua transaksi.' },
  { id: 'promo2', code: 'MAKANMURAH', title: 'Diskon Rp 25.000 GoFood', description: 'Min. pembelian Rp 100.000 di merchant pilihan.' },
  { id: 'promo3', code: 'KIRIMCEPAT', title: 'Potongan Ongkir GoSend', description: 'Diskon 50% untuk pengiriman instan.' },
  { id: 'promo4', code: 'JALANSERU', title: 'Voucher GoRide Rp 5.000', description: 'Berlaku untuk 3x perjalanan.' },
];

/**
 * Layar untuk menampilkan daftar promosi atau voucher yang dimiliki pengguna.
 */
const PromotionsScreen = ({ navigation }: any) => {

  const handleSelectPromotion = (promotion: any) => {
    // Navigasi ke layar detail dengan membawa data promosi
    console.log('Melihat detail promo:', promotion.title);
    // navigation.navigate('PromotionDetail', { promotion });
  };

  const renderPromotion = ({ item }: { item: typeof DUMMY_PROMOTIONS[0] }) => (
    <TouchableOpacity style={styles.promoCard} onPress={() => handleSelectPromotion(item)}>
      <View style={styles.iconContainer}>
        <Ticket size={32} color={Colors.primary} />
      </View>
      <View style={styles.promoDetails}>
        <Text style={styles.promoTitle}>{item.title}</Text>
        <Text style={styles.promoDescription}>{item.description}</Text>
      </View>
      <View style={styles.promoAction}>
        <Text style={styles.useButtonText}>Lihat</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Voucher & Promosi</Text>
      </View>
      <FlatList
        data={DUMMY_PROMOTIONS}
        renderItem={renderPromotion}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  listContainer: {
    padding: 16,
  },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconContainer: {
    marginRight: 16,
  },
  promoDetails: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.foreground,
  },
  promoDescription: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginTop: 4,
  },
  promoAction: {
    marginLeft: 16,
  },
  useButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
});

export default PromotionsScreen;

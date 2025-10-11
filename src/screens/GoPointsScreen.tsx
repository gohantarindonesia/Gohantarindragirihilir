import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { Colors } from '../constants/theme';
import Watermark from '../components/Watermark';
import VoucherCard from '../components/VoucherCard';
import { Ionicons } from '@expo/vector-icons';

import { AppDispatch, RootState } from '../store/store';
import { fetchLoyaltyData, redeemVoucher, RedeemableVoucher } from '../store/loyaltySlice';
import { DUMMY_VOUCHERS, HOW_TO_GET_POINTS } from '../constants/dummyData';

const Section: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const GoPointsScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { points, status, error } = useSelector((state: RootState) => state.loyalty);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchLoyaltyData(user.uid));
    }
  }, [dispatch, user]);

  const handleRedeemVoucher = (voucherToRedeem: RedeemableVoucher) => {
    if (!user) return;

    if (points < voucherToRedeem.points) {
      Alert.alert('Gagal', 'Poin Anda tidak cukup untuk menukar voucher ini.');
      return;
    }

    Alert.alert(
      'Konfirmasi Penukaran',
      `Anda akan menukar ${voucherToRedeem.points.toLocaleString('id-ID')} poin dengan "${voucherToRedeem.name}". Lanjutkan?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Tukar',
          onPress: () => {
            dispatch(redeemVoucher({ userId: user.uid, voucher: voucherToRedeem })).then((result) => {
              if (redeemVoucher.fulfilled.match(result)) {
                Alert.alert('Berhasil!', 'Voucher berhasil ditukar dan ditambahkan ke akun Anda.');
              } else if (redeemVoucher.rejected.match(result)) {
                Alert.alert('Gagal', result.payload as string || 'Terjadi kesalahan saat menukar voucher.');
              }
            });
          },
        },
      ]
    );
  };

  const renderHowToItem = ({ item }: { item: { id: string, title: string, description: string } }) => (
    <View style={styles.howToItem}>
      <Ionicons name="checkmark-circle-outline" size={24} color={Colors.primary} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.howToTitle}>{item.title}</Text>
        <Text style={styles.howToDescription}>{item.description}</Text>
      </View>
    </View>
  );

  if (status === 'loading' && points === 0) {
    return <SafeAreaView style={styles.centered}><ActivityIndicator size="large" color={Colors.primary} /></SafeAreaView>;
  }

  if (status === 'failed') {
    return <SafeAreaView style={styles.centered}><Text>Error: {error}</Text></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.headerText}>GoPoints Kamu</Text>
          <View style={styles.pointsBalanceContainer}>
            <Ionicons name="diamond" size={32} color={'#FFD700'} />
            <Text style={styles.pointsBalance}>{points.toLocaleString('id-ID')}</Text>
          </View>
        </View>

        <Section title="Cara Dapat Poin">
          <FlatList
            data={HOW_TO_GET_POINTS}
            renderItem={renderHowToItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </Section>

        <Section title="Tukar Poin dengan Voucher">
          <FlatList
            data={DUMMY_VOUCHERS} // Anda bisa memuat ini dari Firebase juga jika perlu
            renderItem={({ item }) => <VoucherCard voucher={item} onRedeem={handleRedeemVoucher} />}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </Section>
        
        <Watermark />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContainer: { paddingBottom: 32 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, padding: 24, alignItems: 'center', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerText: { fontSize: 16, color: '#fff', opacity: 0.8 },
  pointsBalanceContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  pointsBalance: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginLeft: 8 },
  section: { marginTop: 24, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.foreground, marginBottom: 16 },
  howToItem: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#fff', borderRadius: 8, marginBottom: 8 },
  howToTitle: { fontSize: 14, fontWeight: '600', color: Colors.foreground },
  howToDescription: { fontSize: 12, color: Colors.mutedForeground, marginTop: 2 },
});

export default GoPointsScreen;

import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';

const CANCELLATION_REASONS = [
  { id: '1', text: 'Ingin mengubah pesanan' },
  { id: '2', text: 'Menunggu terlalu lama' },
  { id: '3', text: 'Alamat pengiriman salah' },
  { id: '4', text: 'Pengemudi tidak bergerak' },
  { id: '5', text: 'Tidak sengaja memesan' },
  { id: '6', text: 'Lainnya' },
];

/**
 * Layar untuk membatalkan pesanan yang sedang berlangsung.
 */
const CancelOrderScreen = ({ navigation, route }: any) => {
  // const { orderId } = route.params;
  const orderId = 'ORD12345'; // Contoh orderId

  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  const handleCancelOrder = () => {
    if (!selectedReason) {
      Alert.alert('Pilih Alasan', 'Anda harus memilih alasan pembatalan.');
      return;
    }

    Alert.alert(
      'Konfirmasi Pembatalan',
      'Apakah Anda yakin ingin membatalkan pesanan ini?',
      [
        { text: 'Tidak', style: 'cancel' },
        {
          text: 'Ya, Batalkan',
          style: 'destructive',
          onPress: () => {
            console.log(`Pesanan ${orderId} dibatalkan dengan alasan: ${selectedReason}`);
            // Logika untuk mengirim request pembatalan ke server
            // Navigasi kembali atau ke halaman utama setelah pembatalan
            navigation.popToTop();
          },
        },
      ]
    );
  };

  const renderReason = ({ item }: { item: { id: string, text: string } }) => {
    const isSelected = item.id === selectedReason;
    return (
      <TouchableOpacity
        style={[styles.reasonButton, isSelected && styles.reasonButtonSelected]}
        onPress={() => setSelectedReason(item.id)}
      >
        <Text style={[styles.reasonText, isSelected && styles.reasonTextSelected]}>
          {item.text}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Batalkan Pesanan</Text>
        <Text style={styles.subtitle}>
          Pilih alasan yang paling sesuai mengapa Anda ingin membatalkan pesanan ini.
        </Text>
      </View>

      <FlatList
        data={CANCELLATION_REASONS}
        renderItem={renderReason}
        keyExtractor={(item) => item.id}
        extraData={selectedReason}
      />

      <View style={styles.footer}>
        <Button
          title="Konfirmasi Pembatalan"
          onPress={handleCancelOrder}
          disabled={!selectedReason}
          color={Colors.destructive}
        />
        <View style={{ marginTop: 12 }}>
          <Button
            title="Kembali"
            onPress={() => navigation.goBack()}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.foreground,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.mutedForeground,
    textAlign: 'center',
    marginTop: 8,
  },
  reasonButton: {
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  reasonButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '1A',
  },
  reasonText: {
    fontSize: 16,
    color: Colors.foreground,
  },
  reasonTextSelected: {
    fontWeight: 'bold',
    color: Colors.primary,
  },
  footer: {
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});

export default CancelOrderScreen;

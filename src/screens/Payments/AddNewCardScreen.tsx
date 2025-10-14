import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/theme';
import { CreditCard } from 'lucide-react-native';

/**
 * Layar untuk menambahkan kartu kredit/debit baru sebagai metode pembayaran.
 */
const AddNewCardScreen = ({ navigation }: any) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const isFormFilled = cardNumber.length >= 16 && cardHolder.trim() !== '' && expiryDate.length >= 5 && cvv.length >= 3;

  const handleAddCard = () => {
    if (!isFormFilled) return;

    console.log('Menambahkan kartu:', { cardNumber, cardHolder, expiryDate, cvv });
    Alert.alert('Sukses', 'Kartu baru berhasil ditambahkan.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Tambah Kartu Baru</Text>
        </View>

        {/* Placeholder untuk Card UI */}
        <View style={styles.cardPreview}>
          <CreditCard size={40} color={Colors.card} strokeWidth={1} />
          <Text style={styles.cardText}>{cardNumber || '**** **** **** ****'}</Text>
          <View style={styles.cardDetailsRow}>
            <Text style={styles.cardText}>{cardHolder || 'NAMA PEMEGANG KARTU'}</Text>
            <Text style={styles.cardText}>{expiryDate || 'MM/YY'}</Text>
          </View>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nomor Kartu</Text>
          <TextInput
            style={styles.input}
            value={cardNumber}
            onChangeText={setCardNumber}
            placeholder="1234 5678 9876 5432"
            placeholderTextColor={Colors.mutedForeground}
            keyboardType="number-pad"
            maxLength={19} // 16 digits + 3 spaces
          />

          <Text style={styles.label}>Nama Pemegang Kartu</Text>
          <TextInput
            style={styles.input}
            value={cardHolder}
            onChangeText={setCardHolder}
            placeholder="Nama sesuai kartu"
            placeholderTextColor={Colors.mutedForeground}
          />

          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.label}>Tanggal Kedaluwarsa</Text>
              <TextInput
                style={styles.input}
                value={expiryDate}
                onChangeText={setExpiryDate}
                placeholder="MM/YY"
                placeholderTextColor={Colors.mutedForeground}
                keyboardType="number-pad"
                maxLength={5}
              />
            </View>
            <View style={styles.col}>
              <Text style={styles.label}>CVV</Text>
              <TextInput
                style={styles.input}
                value={cvv}
                onChangeText={setCvv}
                placeholder="123"
                placeholderTextColor={Colors.mutedForeground}
                keyboardType="number-pad"
                maxLength={3}
                secureTextEntry
              />
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            title="Tambah Kartu"
            onPress={handleAddCard}
            disabled={!isFormFilled}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContainer: { padding: 24 },
  header: { marginBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: Colors.foreground },
  cardPreview: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 24,
    marginBottom: 32,
    justifyContent: 'space-between',
    height: 200,
  },
  cardText: { color: Colors.card, fontSize: 16, letterSpacing: 1 },
  cardDetailsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  form: { marginBottom: 32 },
  label: { fontSize: 16, color: Colors.foreground, marginBottom: 8 },
  input: {
    height: 50,
    backgroundColor: Colors.card,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.foreground,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  col: { flex: 1, marginRight: 8 },
  footer: {},
});

export default AddNewCardScreen;

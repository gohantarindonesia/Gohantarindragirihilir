export const formatCurrency = (amount: number): string => {
  // Menggunakan format standar tanpa spasi setelah Rp untuk konsistensi
  return `Rp${amount.toLocaleString('id-ID')}`;
};
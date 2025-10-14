import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';
import userReducer from './userSlice';
import locationReducer from './locationSlice';
import restaurantReducer from './restaurantSlice';
import notificationReducer from './notificationSlice';
import loyaltyReducer from './loyaltySlice';
import analyticsReducer from './analyticsSlice';
import newsReducer from './newsSlice'; // <-- 1. Impor news reducer

const rootReducer = combineReducers({
  /**
   * auth: Menangani semua state yang berkaitan dengan otentikasi pengguna,
   * seperti status login, token, dan informasi pengguna yang sedang login.
   */
  auth: authReducer,

  /**
   * cart: Mengelola state keranjang belanja untuk layanan seperti GoFood atau GoMart,
   * termasuk item di dalamnya, jumlah, dan subtotal.
   */
  cart: cartReducer,

  /**
   * user: Menyimpan informasi detail profil pengguna,
   * seperti nama, email, nomor telepon, dan preferensi lainnya.
   */
  user: userReducer,

  /**
   * location: Bertanggung jawab atas state lokasi pengguna saat ini,
   * termasuk koordinat (latitude, longitude) dan alamat yang terdeteksi.
   */
  location: locationReducer,

  /**
   * restaurant: Mengelola state yang berhubungan dengan restoran,
   * misalnya daftar restoran, detail restoran yang dipilih, dan menu.
   */
  restaurant: restaurantReducer,

  /**
   * notifications: Menangani state notifikasi yang diterima pengguna,
   * seperti status notifikasi (sudah dibaca/belum) dan riwayat notifikasi.
   */
  notifications: notificationReducer,

  /**
   * loyalty: Menyimpan data terkait program loyalitas pengguna,
   * seperti jumlah poin (GoPoints) dan tingkatan keanggotaan.
   */
  loyalty: loyaltyReducer,

  /**
   * analytics: Digunakan untuk melacak interaksi pengguna di dalam aplikasi
   * untuk tujuan analisis dan peningkatan layanan.
   */
  analytics: analyticsReducer,

  /**
   * news: Mengelola state yang berkaitan dengan berita dan artikel,
   * seperti daftar artikel, artikel unggulan, dan status pengambilan data.
   */
  news: newsReducer, // <-- 2. Tambahkan ke root reducer
});

/**
 * RootState mendefinisikan tipe data untuk keseluruhan state Redux,
 * yang berguna untuk digunakan di seluruh aplikasi dengan TypeScript.
 */
export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;

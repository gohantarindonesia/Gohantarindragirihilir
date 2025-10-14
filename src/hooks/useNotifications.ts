import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Subscription } from 'expo-modules-core';

import { AppDispatch } from '../store/store';
import { setPushToken } from '../store/authSlice';
import { addNotification } from '../store/notificationSlice'; // Impor aksi untuk menyimpan notifikasi

// Konfigurasi bagaimana notifikasi ditangani saat aplikasi terbuka
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true, // Notifikasi akan bersuara
    shouldSetBadge: false, // Ikon aplikasi tidak akan memiliki badge hitungan
  }),
});

export const useNotifications = () => {
  const dispatch = useDispatch<AppDispatch>();
  const notificationListener = useRef<Subscription>();
  const responseListener = useRef<Subscription>();

  useEffect(() => {
    const registerForPushNotificationsAsync = async () => {
      if (!Device.isDevice) {
        console.warn('Push Notifications hanya berfungsi di perangkat fisik.');
        return;
      }

      // 1. Meminta izin kepada pengguna
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        alert('Izin notifikasi tidak diberikan!');
        return;
      }

      // 2. Mengatur channel Android (diperlukan untuk Android 8.0+)
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF231F7C',
        });
      }

      // 3. Mendapatkan token push Expo
      try {
        const token = (await Notifications.getExpoPushTokenAsync({
          // Pastikan Anda telah mengisi projectId di app.json di bawah extra.eas
          projectId: 'YOUR_EAS_PROJECT_ID_HERE', 
        })).data;
        console.log('Expo Push Token:', token);
        
        // 4. Simpan token ke Redux untuk digunakan di seluruh aplikasi
        dispatch(setPushToken(token));

      } catch (error) {
        console.error('Gagal mendapatkan push token:', error);
      }
    };

    registerForPushNotificationsAsync();

    // Listener #1: Berjalan saat notifikasi diterima KETIKA aplikasi sedang terbuka
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log('Notifikasi diterima:', notification.request.content);
      // Simpan notifikasi ke Redux agar muncul di NotificationsScreen
      // dispatch(addNotification(notification.request.content)); // <--- DINONAKTIFKAN SEMENTARA UNTUK DIAGNOSIS ANR
    });

    // Listener #2: Berjalan saat pengguna MENGETUK atau berinteraksi dengan notifikasi
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log('Notifikasi diklik:', response);
      const data = response.notification.request.content.data;
      // Anda bisa menambahkan logika navigasi di sini berdasarkan `data`
      // contoh: if (data.screen === 'Orders') { navigation.navigate('OrdersTab') }
    });

    // Cleanup: Hapus listeners saat komponen tidak lagi digunakan
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, [dispatch]);
};

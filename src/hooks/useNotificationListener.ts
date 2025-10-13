import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../store/userSlice'; // Aksi untuk menyimpan notifikasi di Redux

// Konfigurasi handler notifikasi
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const useNotificationListener = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Listener saat notifikasi diterima saat aplikasi dibuka
    const subscription1 = Notifications.addNotificationReceivedListener(notification => {
      dispatch(addNotification(notification.request.content.data));
    });

    // Listener saat pengguna menekan notifikasi
    const subscription2 = Notifications.addNotificationResponseReceivedListener(response => {
      // Navigasi ke layar yang sesuai berdasarkan data notifikasi
      console.log(response);
    });

    return () => {
      subscription1.remove();
      subscription2.remove();
    };
  }, [dispatch]);
};

import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Konfigurasi bagaimana notifikasi ditampilkan saat aplikasi berjalan (foreground)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

class NotificationService {
  // Method untuk mendaftarkan perangkat untuk push notifications
  async registerForPushNotificationsAsync(): Promise<string | null> {
    let token: string | null = null;

    // Hanya berjalan di perangkat fisik, bukan di simulator
    if (Device.isDevice) {
      // 1. Cek status izin yang sudah ada
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      // 2. Jika belum ada izin, minta izin kepada pengguna
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      // 3. Jika pengguna tidak memberikan izin, keluar dari fungsi
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return null;
      }

      // 4. Dapatkan Expo Push Token
      // Gunakan projectId Anda dari app.json
      token = (await Notifications.getExpoPushTokenAsync({
        projectId: 'your-project-id', // Ganti dengan Project ID Anda
      })).data;
      console.log('Expo Push Token:', token);

    } else {
      alert('Must use physical device for Push Notifications');
    }

    // Atur konfigurasi notifikasi untuk Android
    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    return token;
  }

  // Method untuk menambahkan listener saat notifikasi diterima
  addNotificationReceivedListener(listener: (event: Notifications.Notification) => void) {
    return Notifications.addNotificationReceivedListener(listener);
  }

  // Method untuk menambahkan listener saat ada respons terhadap notifikasi (misal: di-tap)
  addNotificationResponseReceivedListener(listener: (event: Notifications.NotificationResponse) => void) {
    return Notifications.addNotificationResponseReceivedListener(listener);
  }

  // Method untuk menghapus listener (jika diperlukan, untuk mencegah memory leaks)
  removeNotificationSubscription(subscription: Notifications.Subscription) {
    Notifications.removeNotificationSubscription(subscription);
  }
}

export default new NotificationService();

// functions/index.ts
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

// Inisialisasi Firebase Admin SDK
admin.initializeApp();

/**
 * Cloud Function yang dipicu saat dokumen di koleksi 'orders' diperbarui.
 * Ini akan mengirimkan notifikasi push ke pengguna ketika status pesanan berubah.
 */
export const sendOrderUpdateNotification = functions.firestore
  .document("orders/{orderId}")
  .onUpdate(async (change, context) => {
    const previousOrderData = change.before.data();
    const newOrderData = change.after.data();

    // Cek apakah status telah berubah
    if (previousOrderData.status === newOrderData.status) {
      console.log("Status tidak berubah, tidak ada notifikasi yang dikirim.");
      return null;
    }

    const userPushToken = newOrderData.userPushToken; // Asumsi token disimpan di sini
    const newStatus = newOrderData.status;

    if (!userPushToken) {
      console.log("Tidak ada push token untuk pengguna ini, tidak bisa mengirim notifikasi.");
      return null;
    }

    // Tentukan pesan notifikasi berdasarkan status baru
    let notificationTitle = "Update Pesanan Anda";
    let notificationBody = `Status pesanan Anda sekarang: ${newStatus}`;

    switch (newStatus) {
      case "Disiapkan":
        notificationTitle = "Restoran sedang menyiapkan pesananmu!";
        notificationBody = "Mohon tunggu sebentar, makananmu sedang dimasak.";
        break;
      case "Diantar":
        notificationTitle = "Pesananmu sudah di jalan!";
        notificationBody = "Driver kami sedang menuju lokasimu.";
        break;
      case "Selesai":
        notificationTitle = "Pesanan telah tiba!";
        notificationBody = "Selamat menikmati pesananmu. Jangan lupa beri rating!";
        break;
      case "Dibatalkan":
        notificationTitle = "Pesanan Dibatalkan";
        notificationBody = "Sayang sekali, pesananmu telah dibatalkan.";
        break;
    }

    // Buat payload notifikasi
    const payload = {
      notification: {
        title: notificationTitle,
        body: notificationBody,
        sound: "default",
      },
      data: {
        orderId: context.params.orderId, // Kirim ID pesanan untuk navigasi
        screen: "OrderTracking", // Layar tujuan saat notifikasi diklik
      },
    };

    try {
      console.log(`Mengirim notifikasi ke token: ${userPushToken}`);
      await admin.messaging().sendToDevice(userPushToken, payload);
      console.log("Notifikasi berhasil dikirim.");
    } catch (error) {
      console.error("Gagal mengirim notifikasi:", error);
    }

    return null;
  });


/**
 * Cloud Function yang dipicu saat dokumen baru dibuat di 'communityPosts'.
 * Ini akan mengirimkan notifikasi ke semua pengguna di lokasi yang sama.
 */
export const sendCommunityPostNotification = functions.region('asia-southeast2').firestore
  .document("communityPosts/{postId}")
  .onCreate(async (snapshot, context) => {
    const postData = snapshot.data();
    const { location, userName, text, userId } = postData;

    console.log(`Postingan baru dibuat di ${location} oleh ${userName}.`);

    if (!location || !userName || !text) {
      console.log("Data postingan tidak lengkap, notifikasi tidak dikirim.");
      return null;
    }
    
    // 1. Dapatkan semua token dari pengguna di lokasi yang sama
    const usersRef = admin.firestore().collection("users");
    const snapshotUsers = await usersRef.where("location", "==", location).get();

    if (snapshotUsers.empty) {
      console.log("Tidak ada pengguna yang ditemukan di lokasi ini.");
      return null;
    }
    
    const tokens: string[] = [];
    snapshotUsers.forEach((doc) => {
      const userData = doc.data();
      // Pastikan tidak mengirim notifikasi ke pembuat postingan sendiri
      if (userData.pushToken && doc.id !== userId) {
        tokens.push(userData.pushToken);
      }
    });

    if (tokens.length === 0) {
      console.log("Tidak ada token notifikasi yang valid untuk dikirim.");
      return null;
    }
    
    // 2. Buat payload notifikasi
    const payload = {
      notification: {
        title: `Postingan Baru di ${location}`,
        body: `${userName}: ${text.substring(0, 100)}${text.length > 100 ? '...' : ''}`,
        sound: "default",
      },
      data: {
        postId: context.params.postId,
        screen: "GoBuddyTab", // Arahkan pengguna ke tab komunitas
      },
    };

    // 3. Kirim notifikasi ke semua token
    try {
      console.log(`Mengirim notifikasi ke ${tokens.length} pengguna.`);
      const response = await admin.messaging().sendToDevice(tokens, payload);
      console.log("Notifikasi berhasil dikirim:", response);
      
      // Cleanup token yang tidak valid jika ada
      response.results.forEach((result, index) => {
        const error = result.error;
        if (error) {
          console.error('Gagal mengirim notifikasi ke ', tokens[index], error);
          if (error.code === 'messaging/invalid-registration-token' ||
              error.code === 'messaging/registration-token-not-registered') {
            // Hapus token dari database
          }
        }
      });

    } catch (error) {
      console.error("Gagal mengirim notifikasi:", error);
    }

    return null;
  });

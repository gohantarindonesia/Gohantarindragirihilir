
// src/services/orderAssignment.service.ts
import { PrismaClient, Order, Driver, OrderStatus } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Menghitung jarak antara dua koordinat geografis menggunakan formula Haversine.
 * @returns Jarak dalam kilometer.
 */
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius bumi dalam kilometer
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    0.5 - Math.cos(dLat) / 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    (1 - Math.cos(dLon)) / 2;

  return R * 2 * Math.asin(Math.sqrt(a));
}

export const OrderAssignmentService = {
  /**
   * Menemukan driver terbaik (terdekat) untuk sebuah pesanan.
   * @param order - Objek pesanan yang memerlukan driver.
   */
  async findBestDriver(order: { originLat: number, originLng: number }): Promise<Driver | null> {
    // 1. Cari semua driver yang online, terverifikasi, dan tidak sedang mengerjakan pesanan lain.
    const availableDrivers = await prisma.driver.findMany({
      where: {
        isOnline: true,
        isVerified: true,
        // Seorang driver tersedia jika mereka tidak memiliki pesanan dengan status aktif.
        orders: {
          none: {
            status: {
              in: ['ACCEPTED', 'PICKING_UP', 'DELIVERING']
            }
          }
        }
      },
    });

    if (availableDrivers.length === 0) {
      console.log('No available drivers found.');
      return null;
    }

    // 2. Iterasi melalui driver yang tersedia untuk menemukan yang terdekat.
    let bestDriver: Driver | null = null;
    let minDistance = Infinity;

    for (const driver of availableDrivers) {
      if (driver.currentLat && driver.currentLng) {
        const distance = calculateDistance(
          order.originLat,
          order.originLng,
          driver.currentLat,
          driver.currentLng
        );

        if (distance < minDistance) {
          minDistance = distance;
          bestDriver = driver;
        }
      }
    }
    
    console.log(`Found best driver: ${bestDriver?.id} at ${minDistance.toFixed(2)} km`);
    return bestDriver;
  },

  /**
   * Menugaskan pesanan ke driver yang dipilih dan mengirim notifikasi.
   * @param orderId ID pesanan yang akan ditugaskan.
   * @param driverId ID driver yang akan menerima pesanan.
   */
  async assignOrderToDriver(orderId: string, driverId: string) {
    // 1. Update pesanan dengan ID driver dan ubah statusnya
    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: {
        driverId: driverId,
        status: 'ACCEPTED', // Status berubah menjadi ACCEPTED
      },
      include: {
        user: true, // Sertakan info pelanggan untuk driver
        driver: { include: { user: true } } // Sertakan info driver untuk konfirmasi
      }
    });

    // 2. (Integrasi Socket.IO) Kirim notifikasi ke driver yang dipilih.
    // Anda akan memanggil ini dari tempat di mana Anda memiliki akses ke instance `io`.
    // Contoh: io.to(`driver_${driverId}`).emit('new_order_assigned', updatedOrder);
    console.log(`Order ${orderId} assigned to driver ${driverId}. Emitting notification...`);

    return updatedOrder;
  }
};

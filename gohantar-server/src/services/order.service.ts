import { PrismaClient } from '@prisma/client';
import { OrderAssignmentService } from './orderAssignment.service'; // Impor layanan baru

const prisma = new PrismaClient();

export const OrderService = {
  /**
   * Membuat pesanan baru, lalu mencoba menugaskannya ke driver terdekat.
   */
  async createOrder(orderData: any) {
    // 1. Buat pesanan dengan status awal 'PENDING'
    // Pastikan orderData berisi semua field yang diperlukan, termasuk userId, originLat, originLng, dll.
    const newOrder = await prisma.order.create({
      data: {
        ...orderData,
        status: 'PENDING', // Selalu mulai dengan status PENDING
      },
    });

    console.log(`New order created with ID: ${newOrder.id}, finding driver...`);

    // 2. Segera coba cari driver terbaik untuk pesanan ini
    // Pastikan newOrder memiliki properti originLat dan originLng
    const bestDriver = await OrderAssignmentService.findBestDriver({
      originLat: newOrder.originLat, // Asumsi field ini ada
      originLng: newOrder.originLng, // Asumsi field ini ada
    });

    // 3. Jika driver yang cocok ditemukan, tugaskan pesanan kepadanya
    if (bestDriver) {
      await OrderAssignmentService.assignOrderToDriver(newOrder.id, bestDriver.id);
    } else {
      // 4. Jika tidak ada driver yang tersedia, log pesan.
      // Pesanan akan tetap berstatus 'PENDING'.
      // Di sini Anda bisa menambahkan logika untuk memberi tahu admin atau mencoba lagi nanti.
      console.log(`No available drivers for order ${newOrder.id}. Order remains PENDING.`);
    }

    // Kembalikan objek pesanan awal yang dibuat.
    // Statusnya mungkin sudah diubah menjadi 'ACCEPTED' oleh assignOrderToDriver,
    // tapi client yang memanggil tidak perlu menunggu hasil penugasan.
    return newOrder;
  },

  async getOrdersByUserId(userId: string) {
    return await prisma.order.findMany({
      where: { userId },
      include: {
        driver: { include: { user: { select: { name: true } } } } // Tampilkan nama driver
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async updateOrderStatus(orderId: string, status: string) {
    // Deprecated: Logika ini lebih baik ditangani oleh controller/service yang spesifik
    // seperti orderAssignment atau driver actions.
    // return await prisma.order.update({ where: { id: orderId }, data: { status } });
  },
};

// src/services/payment.service.ts
import { MidtransClient } from 'midtrans-client';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Inisialisasi Midtrans Snap/CoreApi Client
// Gunakan Snap untuk redirect atau CoreApi untuk backend-to-backend
const snap = new MidtransClient.Snap({
  isProduction: false, // Ganti ke true di produksi
  serverKey: process.env.MIDTRANS_SERVER_KEY!,
  clientKey: process.env.MIDTRANS_CLIENT_KEY!,
});

export const PaymentService = {
  async createTransaction(orderData: any, user: any) {
    const parameter = {
        transaction_details: {
            order_id: orderData.id, // ID unik dari pesanan Anda
            gross_amount: orderData.totalAmount,
        },
        customer_details: {
            first_name: user.name.split(' ')[0], // Asumsi nama dipisah spasi
            last_name: user.name.split(' ').slice(1).join(' ') || undefined,
            email: user.email,
            // phone: user.phone, // Jika ada
        },
        // Anda bisa menambahkan item_details, credit_card, dll.
    };

    try {
      const transaction = await snap.createTransaction(parameter);
      
      // Simpan token transaksi ke database Anda, kaitkan dengan orderId
      await prisma.payment.create({
        data: {
          orderId: orderData.id,
          grossAmount: orderData.totalAmount,
          status: 'pending', // Status awal
          paymentToken: transaction.token, // Token dari Midtrans
          redirectUrl: transaction.redirect_url, // URL untuk redirect pembayaran
        },
      });

      return transaction; // Kirim kembali ke client untuk redirect
    } catch (error) {
      console.error("Midtrans transaction creation failed:", error);
      throw new Error('Failed to create payment transaction');
    }
  },

  async handleNotification(notification: any) {
    // Gunakan Core API untuk validasi notifikasi yang lebih aman
    const coreApi = new MidtransClient.CoreApi({
        isProduction: false,
        serverKey: process.env.MIDTRANS_SERVER_KEY!,
        clientKey: process.env.MIDTRANS_CLIENT_KEY!,
    });

    try {
        const statusResponse = await coreApi.transaction.notification(notification);
        
        const orderId = statusResponse.order_id;
        const transactionStatus = statusResponse.transaction_status;
        const fraudStatus = statusResponse.fraud_status;

        console.log(`Transaction notification received. Order ID: ${orderId}, Transaction Status: ${transactionStatus}, Fraud Status: ${fraudStatus}`);

        let newStatus: 'PAID' | 'CANCELLED' | 'PENDING' | 'FAILED' = 'PENDING';

        // Logika untuk menentukan status pesanan berdasarkan notifikasi Midtrans
        if (transactionStatus == 'capture' || transactionStatus == 'settlement') {
            if (fraudStatus == 'accept') {
                newStatus = 'PAID';
            }
        } else if (transactionStatus == 'cancel' || transactionStatus == 'deny' || transactionStatus == 'expire') {
            newStatus = 'FAILED';
        }

        // Update status pesanan dan pembayaran di database Anda
        if (newStatus === 'PAID') {
            await prisma.$transaction([
                prisma.order.update({ where: { id: orderId }, data: { status: 'PAID' } }),
                prisma.payment.updateMany({ where: { orderId: orderId }, data: { status: 'success' } })
            ]);
        } else if (newStatus === 'FAILED') {
            await prisma.$transaction([
                prisma.order.update({ where: { id: orderId }, data: { status: 'CANCELLED' } }),
                prisma.payment.updateMany({ where: { orderId: orderId }, data: { status: 'failure' } })
            ]);
        }

        console.log(`Order ${orderId} status updated to ${newStatus}`);

    } catch (error: any) {
        console.error("Midtrans notification handling failed:", error.message);
        // Jangan throw error di sini agar Midtrans tidak mengirim ulang notifikasi terus-menerus
        // Cukup log errornya untuk diinvestigasi
    }
  }
};
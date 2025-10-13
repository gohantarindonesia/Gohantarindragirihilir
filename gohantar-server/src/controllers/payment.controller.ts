// src/controllers/payment.controller.ts
import { Request, Response } from 'express';
import { PaymentService } from '../services/payment.service';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Definisikan tipe kustom agar sesuai dengan middleware kita
interface AuthRequest extends Request {
  user?: { id: string; email: string; };
}

export const createPayment = async (req: AuthRequest, res: Response) => {
  try {
    const { orderId } = req.body;
    const userId = req.user?.id;

    if (!orderId || !userId) {
      return res.status(400).json({ message: 'Order ID is required.' });
    }

    // Ambil data pesanan dan pengguna untuk Midtrans
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!order || !user) {
      return res.status(404).json({ message: 'Order or user not found.' });
    }

    // Pastikan pengguna hanya bisa membayar pesanannya sendiri
    if (order.userId !== userId) {
      return res.status(403).json({ message: 'Forbidden: You can only pay for your own orders.' });
    }

    // Panggil service untuk membuat transaksi Midtrans
    const transaction = await PaymentService.createTransaction(order, user);
    res.status(201).json(transaction); // Kirim redirect_url ke client

  } catch (error: any) {
    res.status(500).json({ message: 'Failed to create payment', error: error.message });
  }
};

export const handleMidtransNotification = async (req: Request, res: Response) => {
  try {
    // Panggil service untuk memproses notifikasi di background
    PaymentService.handleNotification(req.body);
    
    // Kirim respons 200 OK ke Midtrans untuk menandakan notifikasi sudah diterima
    res.status(200).send('ok');

  } catch (error: any) {
    // Sebaiknya hanya log error, agar Midtrans tidak coba mengirim ulang terus menerus
    console.error("Failed to acknowledge Midtrans notification:", error);
    res.status(500).send('error');
  }
};

// src/routes/payment.routes.ts
import { Router } from 'express';
import { createPayment, handleMidtransNotification } from '../controllers/payment.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Rute untuk membuat transaksi pembayaran (memerlukan autentikasi)
router.post('/', authMiddleware, createPayment);

// Rute untuk menerima webhook notifikasi dari Midtrans (tanpa autentikasi)
router.post('/notification', handleMidtransNotification);

export default router;

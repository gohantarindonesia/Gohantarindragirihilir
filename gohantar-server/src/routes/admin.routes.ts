
// src/routes/admin.routes.ts
import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { adminMiddleware } from '../middleware/admin.middleware';
import {
  getAllOrders,
  createPromo,
  getAllUsers,
  updateOrderStatus,
} from '../controllers/admin.controller';

const router = Router();

// Lindungi semua rute di file ini.
// Permintaan harus melewati authMiddleware terlebih dahulu, baru kemudian adminMiddleware.
router.use(authMiddleware);
router.use(adminMiddleware);

// Rute-rute yang hanya bisa diakses oleh Admin

// Mendapatkan semua pesanan
router.get('/orders', getAllOrders);

// Mendapatkan semua pengguna
router.get('/users', getAllUsers);

// Membuat promo baru
router.post('/promos', createPromo);

// Memperbarui status sebuah pesanan
router.patch('/orders/:orderId/status', updateOrderStatus);

export default router;

import { Router } from 'express';
import { createOrder, getUserOrders } from '../controllers/order.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Semua route di sini butuh autentikasi
router.use(authMiddleware);

router.post('/', createOrder);
router.get('/', getUserOrders);

export default router;

import { Router } from 'express';
import { createPayment, getPayment } from '../controllers/payment.controller';

const router = Router();

router.post('/', createPayment);
router.get('/:id', getPayment);

export default router;

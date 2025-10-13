import { Request, Response } from 'express';
import { OrderService } from '../services/order.service';

// Definisikan tipe kustom untuk memperluas objek Request Express
interface AuthenticatedRequest extends Request {
  user?: { // Jadikan user opsional jika middleware tidak selalu menambahkannya
    id: string;
    // tambahkan properti lain yang mungkin ada di objek user Anda
  };
}

export const createOrder = async (req: AuthenticatedRequest, res: Response) => {
  // Pastikan req.user ada sebelum mengaksesnya
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized: User not authenticated' });
  }
  // req.user didapat dari auth middleware
  const orderData = { ...req.body, userId: req.user.id };
  try {
    const newOrder = await OrderService.createOrder(orderData);
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error });
  }
};

export const getUserOrders = async (req: AuthenticatedRequest, res: Response) => {
  // Pastikan req.user ada sebelum mengaksesnya
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized: User not authenticated' });
  }
  try {
    const orders = await OrderService.getOrdersByUserId(req.user.id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error });
  }
};
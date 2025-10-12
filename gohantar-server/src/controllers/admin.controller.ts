
// src/controllers/admin.controller.ts
import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';

const prisma = new PrismaClient();

/**
 * Mengambil semua pesanan dari database dengan informasi pengguna terkait.
 * Hanya untuk Admin.
 */
export const getAllOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        // Jika Anda memiliki model Driver dan Restaurant, Anda bisa menambahkannya di sini
        // driver: true,
        // restaurant: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching all orders:", error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

/**
 * Membuat entitas promo baru di database.
 * Hanya untuk Admin.
 */
export const createPromo = async (req: AuthRequest, res: Response) => {
  try {
    // Validasi dasar bisa ditambahkan di sini
    const promoData = req.body;
    const newPromo = await prisma.promo.create({ data: promoData });
    res.status(201).json(newPromo);
  } catch (error) {
    console.error("Error creating promo:", error);
    res.status(500).json({ message: 'Failed to create promo' });
  }
};

/**
 * Mengambil semua pengguna dari database.
 * Hanya untuk Admin.
 */
export const getAllUsers = async (req: AuthRequest, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      // Jangan kirim password hash ke client
      select: { id: true, email: true, name: true, role: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
};

/**
 * Memperbarui status pesanan tertentu.
 * Hanya untuk Admin.
 */
export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status }, // Pastikan field 'status' ada di model Order Anda
    });
    res.status(200).json(updatedOrder);
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ message: 'Failed to update order status' });
  }
};

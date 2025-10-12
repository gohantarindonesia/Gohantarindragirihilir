// src/middleware/admin.middleware.ts
import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from './auth.middleware'; // Impor tipe AuthRequest

const prisma = new PrismaClient();

// Middleware ini harus dijalankan SETELAH authMiddleware
export const adminMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const userId = req.user?.userId;

  if (!userId) {
    // Ini seharusnya tidak terjadi jika authMiddleware berjalan lebih dulu
    return res.status(401).json({ message: 'Authentication error' });
  }

  try {
    const user = await prisma.user.findUnique({ 
      where: { id: userId },
      select: { role: true } // Hanya ambil field role untuk efisiensi
    });

    if (user && user.role === 'ADMIN') {
      next(); // Pengguna adalah admin, lanjutkan ke handler berikutnya
    } else {
      // Jika pengguna tidak ditemukan atau bukan admin
      res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
  } catch (error) {
    console.error("Admin middleware error:", error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Definisikan tipe kustom yang konsisten dengan controller Anda
interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-default-secret';

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token required' });
  }

  const token = authHeader.split(' ')[1];
  try {
    // Payload token yang di-decode memiliki properti `userId`
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string };

    // Petakan payload ke objek req.user yang diharapkan oleh controller
    req.user = { id: decoded.userId, email: decoded.email };
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
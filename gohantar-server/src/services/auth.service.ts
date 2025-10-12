import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { CreateUserDto, LoginDto } from '../types/user.types';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET! || 'your-default-secret'; // Fallback untuk pengembangan

export const AuthService = {
  async register(userData: CreateUserDto) {
    const { email, password, name } = userData;
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) throw new Error('User already exists');

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });
    // Jangan kembalikan password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  async login(credentials: LoginDto) {
    const { email, password } = credentials;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new Error('Invalid credentials');

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '7d',
    });
    
    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  },
};
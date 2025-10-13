
// src/server.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';

import authRoutes from './routes/auth.routes';
import orderRoutes from './routes/order.routes';
import paymentRoutes from './routes/payment.routes';

const app = express();
const PORT = process.env.PORT || 3000;
const server = createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// --- DATA GOBUDDY PALSU UNTUK SIMULASI ---
// Ekspor variabel ini agar bisa diakses oleh controller
export const availableBuddies = [
  {
    id: 'buddy-1',
    name: 'Budi Santoso',
    latitude: -6.2188,
    longitude: 106.8556,
    distance: '1.2 km',
  },
  {
    id: 'buddy-2',
    name: 'Citra Dewi',
    latitude: -6.1988,
    longitude: 106.8356,
    distance: '2.5 km',
  },
];
// ----------------------------------------

app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('join_order_room', (orderId: string) => {
    socket.join(`room_order_${orderId}`);
    console.log(`User ${socket.id} joined room for order ${orderId}`);
  });

  socket.on('leave_order_room', (orderId: string) => {
    socket.leave(`room_order_${orderId}`);
    console.log(`User ${socket.id} left room for order ${orderId}`);
  });

  socket.on('update_driver_location', (data: { orderId: string, location: { lat: number, lng: number } }) => {
    io.to(`room_order_${data.orderId}`).emit('location_updated', data.location);
    console.log(`Broadcasting location for order ${data.orderId}:`, data.location);
  });

  socket.on('findBuddy', (data) => {
    console.log(`User ${socket.id} is finding a buddy near:`, data.location);

    setTimeout(() => {
      const buddy = availableBuddies[Math.floor(Math.random() * availableBuddies.length)];
      console.log(`Found a buddy for ${socket.id}:`, buddy.name);
      socket.emit('buddyFound', buddy);
    }, 3000);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server with Socket.IO is running on port ${PORT}`);
});

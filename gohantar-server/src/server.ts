
// src/server.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http'; // Diperlukan untuk Socket.IO
import { Server } from 'socket.io';   // Import Server Socket.IO

// Import rute yang sudah kita buat
import authRoutes from './routes/auth.routes';
import orderRoutes from './routes/order.routes';
import paymentRoutes from './routes/payment.routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Buat server HTTP dari aplikasi Express
const server = createServer(app);

// Inisialisasi Socket.IO dan lampirkan ke server HTTP
// Konfigurasi CORS agar client bisa terhubung
export const io = new Server(server, {
  cors: {
    origin: "*", // Sesuaikan di lingkungan produksi untuk keamanan
    methods: ["GET", "POST"]
  }
});

// Middleware standar untuk Express
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Daftarkan semua rute API Anda
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

// Logika koneksi Socket.IO
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Bergabung ke "room" berdasarkan ID pesanan
  socket.on('join_order_room', (orderId: string) => {
    socket.join(`room_order_${orderId}`);
    console.log(`User ${socket.id} joined room for order ${orderId}`);
  });

  // Meninggalkan "room"
  socket.on('leave_order_room', (orderId: string) => {
    socket.leave(`room_order_${orderId}`);
    console.log(`User ${socket.id} left room for order ${orderId}`);
  });

  // Menerima update lokasi dari driver
  socket.on('update_driver_location', (data: { orderId: string, location: { lat: number, lng: number } }) => {
    // Broadcast lokasi baru ke semua client di room pesanan tersebut
    io.to(`room_order_${data.orderId}`).emit('location_updated', data.location);
    console.log(`Broadcasting location for order ${data.orderId}:`, data.location);
  });

  // Menangani saat koneksi terputus
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Jalankan server melalui instance HTTP, bukan lagi app Express secara langsung
server.listen(PORT, () => {
  console.log(`🚀 Server with Socket.IO is running on port ${PORT}`);
});

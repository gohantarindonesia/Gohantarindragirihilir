// src/services/socketService.ts
import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;

  connect() {
    // Jangan lupa untuk mengganti URL ini dengan URL server produksi Anda
    this.socket = io('http://localhost:3000'); // URL MCP Server
    
    this.socket.on('connect', () => {
      console.log('Socket.IO connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket.IO disconnected');
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Mengirim event ke server
  joinOrderRoom(orderId: string) {
    this.socket?.emit('join_order_room', orderId);
  }

  leaveOrderRoom(orderId: string) {
    this.socket?.emit('leave_order_room', orderId);
  }

  // Mendengarkan event dari server
  onLocationUpdate(callback: (location: { lat: number, lng: number }) => void) {
    this.socket?.on('location_updated', callback);
  }

  // Berhenti mendengarkan event untuk mencegah memory leak
  offLocationUpdate() {
    this.socket?.off('location_updated');
  }
}

// Ekspor sebagai instance tunggal (Singleton Pattern)
export default new SocketService();

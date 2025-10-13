// src/api/ordersApi.ts
import axios from 'axios';
import { getToken } from '../store/authSlice'; // Asumsi Anda menyimpan JWT di Redux

const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api', // URL MCP Server Anda
});

// Interceptor untuk menambahkan JWT ke setiap request
apiClient.interceptors.request.use(async (config: any) => {
  const token = await getToken(); // Fungsi untuk mendapatkan token
  if (token) {
    if (!config.headers) {
      config.headers = {};
    }
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const ordersApi = {
  createOrder: (orderData: any) => apiClient.post('/orders', orderData),
  getOrders: () => apiClient.get('/orders'),
};

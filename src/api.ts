import axios from 'axios';
import { store } from './store/store'; // Impor store Redux Anda

// Buat instance axios
const apiClient = axios.create({
  // Ganti dengan URL backend production Anda saat proses deploy
  baseURL: 'http://localhost:3000/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Tambahkan interceptor untuk menyertakan token autentikasi di setiap request
apiClient.interceptors.request.use(
  (config) => {
    // Ambil token dari state Redux
    const token = store.getState().auth.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;

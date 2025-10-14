import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchNewsArticles } from '../services/newsService'; // <-- 1. Impor dari services layer
import { Article } from '../types';                       // <-- 2. Impor tipe Article terpusat

// Definisikan state untuk slice berita
interface NewsState {
  articles: Article[];
  featuredArticles: Article[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// Inisialisasi state awal (sudah tidak ada data dummy di sini)
const initialState: NewsState = {
  articles: [],
  featuredArticles: [],
  status: 'idle',
  error: null,
};

/**
 * Async Thunk untuk mengambil data berita.
 * Thunk ini sekarang memanggil service layer, yang menyembunyikan detail implementasi
 * dari mana dan bagaimana data diambil.
 */
export const fetchNews = createAsyncThunk('news/fetchNews', async () => {
  console.log('Redux Layer: Menerima action fetchNews, memanggil service...');
  // 3. Memanggil service, yang kemudian akan memanggil API
  const articles = await fetchNewsArticles();
  return articles;
});

// Membuat slice Redux untuk berita
const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {},
  // extraReducers menangani state berdasarkan hasil dari createAsyncThunk
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        console.log('Redux Layer: Status -> loading');
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchNews.fulfilled, (state, action: PayloadAction<Article[]>) => {
        console.log('Redux Layer: Status -> succeeded');
        state.status = 'succeeded';
        state.articles = action.payload;
        // Logika bisnis tetap di slice: memfilter artikel unggulan
        state.featuredArticles = action.payload.filter(
          (article) => article.category === 'Promo'
        );
      })
      .addCase(fetchNews.rejected, (state, action) => {
        console.log('Redux Layer: Status -> failed');
        state.status = 'failed';
        state.error = action.error.message || 'Gagal mengambil data berita.';
      });
  },
});

export default newsSlice.reducer;

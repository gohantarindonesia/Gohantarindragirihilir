import { getNews as getNewsFromApi } from '../api/newsApi';
import { Article } from '../types';

/**
 * Service untuk mengambil data berita.
 * Fungsi ini memanggil fungsi dari lapisan API dan meneruskan hasilnya.
 * Di sini, Anda bisa menambahkan logika bisnis yang lebih kompleks, seperti:
 * - Menggabungkan data dari beberapa endpoint API.
 * - Melakukan transformasi data sebelum dikirim ke Redux.
 * - Menangani logika caching sederhana.
 * @returns Promise yang resolve dengan array artikel.
 */
export const fetchNewsArticles = (): Promise<Article[]> => {
  console.log('Services Layer: Memproses permintaan untuk mengambil berita...');
  // Memanggil lapisan API
  const articles = getNewsFromApi();
  // Saat ini, kita hanya meneruskan data. Tapi logika bisnis bisa ditambahkan di sini.
  return articles;
};

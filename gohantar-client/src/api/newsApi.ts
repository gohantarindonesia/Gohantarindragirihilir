
import axios from 'axios';

const API_KEY = 'YOUR_NEWS_API_KEY'; // Ganti dengan API Key Anda dari NewsAPI.org
const BASE_URL = 'https://newsapi.org/v2';

export interface Article {
  id: string;
  title: string;
  source: string;
  date: string;
  imageUrl: string | null;
  category: string;
  url: string; // Tambahkan properti URL
}

// Fungsi untuk mengambil berita populer di Indonesia
export const getTopHeadlines = async (): Promise<Article[]> => {
  try {
    const response = await axios.get(`${BASE_URL}/top-headlines`, {
      params: {
        country: 'id',
        apiKey: API_KEY,
      },
    });

    // Ubah format data dari API ke format Article yang kita gunakan
    const articles = response.data.articles.map((article: any, index: number) => ({
      id: `${article.source.id || 'unknown'}-${index}`,
      title: article.title,
      source: article.source.name,
      date: new Date(article.publishedAt).toLocaleString(),
      imageUrl: article.urlToImage,
      category: article.category || 'Berita',
      url: article.url, // Simpan URL asli dari artikel
    }));

    return articles;
  } catch (error) {
    console.error('Error fetching news:', error);
    // Jika terjadi error, kembalikan array kosong agar aplikasi tidak crash
    return [];
  } 
};
